// chapa-webhook
// Receives Chapa PAYMENT event POSTs, verifies the Chapa Signature header,
// re-verifies the transaction with Chapa API, then calls hyssop_confirm_order.
// Idempotent: safe to receive the same event multiple times.
//
// Chapa retries on non-200 for up to 10 attempts over 72h.
// We always return 200 so Chapa stops retrying, but only confirm after verify passes.

import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SERVICE_KEY  = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const CHAPA_KEY    = Deno.env.get("CHAPA_SECRET_KEY") ?? "";
const WEBHOOK_SECRET = Deno.env.get("CHAPA_WEBHOOK_SECRET") ?? "";
const CHAPA_BASE   = "https://api.chapa.co/v1";

function ok(msg = "received"): Response {
  return new Response(JSON.stringify({ ok: true, msg }), {
    status: 200, headers: { "Content-Type": "application/json" },
  });
}
function bad(msg: string): Response {
  return new Response(JSON.stringify({ ok: false, msg }), {
    status: 200, // Always 200 to stop Chapa retrying on bad requests
    headers: { "Content-Type": "application/json" },
  });
}

// HMAC-SHA256 of message with key, returned as lowercase hex
async function hmacHex(key: string, message: string): Promise<string> {
  const enc = new TextEncoder();
  const cryptoKey = await crypto.subtle.importKey(
    "raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", cryptoKey, enc.encode(message));
  return Array.from(new Uint8Array(sig)).map(b => b.toString(16).padStart(2, "0")).join("");
}

// Constant-time string comparison to prevent timing attacks
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// PostgREST with service role
async function db(
  path: string,
  method: string,
  body?: unknown,
  params?: Record<string, string>,
): Promise<{ status: number; data: any }> {
  const qs = params ? `?${new URLSearchParams(params).toString()}` : "";
  const res = await fetch(`${SUPABASE_URL}/rest/v1${path}${qs}`, {
    method,
    headers: {
      apikey: SERVICE_KEY,
      Authorization: `Bearer ${SERVICE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  return { status: res.status, data };
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") return ok("not a post, ignoring");

  // 1. Read raw body first (must be before any .json() call — signature is over raw bytes)
  const rawBody = await req.text();

  // 2. Verify Chapa Signature
  // Chapa sends x-chapa-signature: HMAC-SHA256(webhook_secret, payload)
  // Also possibly x-chapa-webhook-signature — handle both header names
  const sigHeader =
    req.headers.get("x-chapa-signature") ||
    req.headers.get("x-chapa-webhook-signature") || "";

  if (!WEBHOOK_SECRET) return bad("webhook_secret_not_configured");

  const expectedSig = await hmacHex(WEBHOOK_SECRET, rawBody);
  if (!safeEqual(sigHeader.toLowerCase(), expectedSig)) {
    console.error("Signature mismatch", { received: sigHeader, expected: expectedSig.slice(0, 8) + "..." });
    return bad("invalid_signature");
  }

  // 3. Parse payload
  let event: any;
  try { event = JSON.parse(rawBody); } catch { return bad("invalid_json"); }

  const txRef: string | undefined = event?.tx_ref ?? event?.trx_ref;
  const eventStatus: string = (event?.status ?? "").toLowerCase();
  const eventType: string   = (event?.type ?? "").toLowerCase();

  // Only process successful payment events
  if (eventType === "payout") return ok("payout_ignored");
  if (eventStatus !== "success") {
    console.log("Non-success event, skipping confirm", { txRef, eventStatus });
    return ok("non_success_ignored");
  }
  if (!txRef) return bad("no_tx_ref");

  // 4. Look up payment in DB
  const pmtRes = await db("/hyssop_payments", "GET", undefined, {
    tx_ref: `eq.${txRef}`,
    select: "id,order_id,amount,currency,status",
  });
  const pmt = (pmtRes.data ?? [])[0] as {
    id: string; order_id: string; amount: string; currency: string; status: string;
  } | undefined;

  if (!pmt) {
    console.error("Payment record not found for tx_ref", txRef);
    return bad("tx_ref_not_found");
  }

  // 5. Idempotency check: already processed?
  if (pmt.status === "success") return ok("already_processed");

  // 6. Re-verify with Chapa API (never trust the webhook payload alone)
  let verifyData: any = null;
  try {
    const verifyRes = await fetch(`${CHAPA_BASE}/transaction/verify/${encodeURIComponent(txRef)}`, {
      headers: { Authorization: `Bearer ${CHAPA_KEY}` },
    });
    const vBody = await verifyRes.json().catch(() => null);
    if (verifyRes.ok && vBody?.status === "success") {
      verifyData = vBody.data;
    } else {
      console.error("Chapa verify failed", { txRef, status: verifyRes.status, body: vBody });
      return bad("chapa_verify_failed");
    }
  } catch (err) {
    console.error("Chapa verify error", err);
    return bad("chapa_verify_error");
  }

  // 7. Validate amount & currency match what we expect
  const verifiedAmount   = Number(verifyData?.amount ?? 0);
  const verifiedCurrency = (verifyData?.currency ?? "").toUpperCase();
  const expectedAmount   = Number(pmt.amount);
  const expectedCurrency = pmt.currency.toUpperCase();

  if (verifiedCurrency !== expectedCurrency) {
    console.error("Currency mismatch", { verifiedCurrency, expectedCurrency });
    return bad("currency_mismatch");
  }
  // Allow ±1 ETB tolerance for floating point rounding
  if (Math.abs(verifiedAmount - expectedAmount) > 1) {
    console.error("Amount mismatch", { verifiedAmount, expectedAmount });
    return bad("amount_mismatch");
  }

  const chapaMode = (verifyData?.mode ?? "test").toLowerCase();

  // 8. Update payment record to success
  await db("/hyssop_payments", "PATCH", {
    status: "success",
    mode: chapaMode,
    provider_reference: verifyData?.reference ?? null,
    raw: verifyData,
    updated_at: new Date().toISOString(),
  }, { tx_ref: `eq.${txRef}` });

  // 9. Update order payment_status to paid
  await db("/hyssop_orders", "PATCH", {
    payment_status: "paid",
    updated_at: new Date().toISOString(),
  }, { id: `eq.${pmt.order_id}` });

  // 10. Confirm the order via business function (confirms stock, queues notification)
  const confirmRes = await db("/rpc/hyssop_confirm_order", "POST", {
    p_order_id: pmt.order_id,
    p_paid: true,
  });
  if (confirmRes.status !== 200 && confirmRes.status !== 204) {
    console.error("hyssop_confirm_order failed", confirmRes.data);
    // Payment is already marked paid — don't return error or Chapa will retry
    // The order stays in pending/paid state and can be manually confirmed
    return ok("payment_recorded_confirm_failed");
  }

  console.log("Order confirmed via Chapa webhook", { txRef, orderId: pmt.order_id });
  return ok("order_confirmed");
});
