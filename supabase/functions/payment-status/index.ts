// payment-status
// Called by the thank-you page every 2 seconds to check if a payment landed.
// Public endpoint — takes tx_ref as a query param, returns payment + order status.
// Never exposes sensitive payment data to the client.

import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SERVICE_KEY  = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";

const CORS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, apikey, Authorization",
};

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...CORS },
  });
}

async function db(
  path: string,
  params?: Record<string, string>,
): Promise<{ status: number; data: any }> {
  const qs = params ? `?${new URLSearchParams(params).toString()}` : "";
  const res = await fetch(`${SUPABASE_URL}/rest/v1${path}${qs}`, {
    headers: {
      apikey: SERVICE_KEY,
      Authorization: `Bearer ${SERVICE_KEY}`,
      "Content-Type": "application/json",
    },
  });
  const data = await res.json().catch(() => null);
  return { status: res.status, data };
}

const TX_REF_RE = /^HY-\d+$/;

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (req.method !== "GET") return json({ error: "method_not_allowed" }, 405);

  const url = new URL(req.url);
  const txRef = url.searchParams.get("tx_ref") ?? "";

  if (!txRef || !TX_REF_RE.test(txRef)) {
    return json({ error: "invalid_tx_ref" }, 400);
  }

  // Fetch payment record
  const pmtRes = await db("/hyssop_payments", {
    tx_ref: `eq.${txRef}`,
    select: "status,amount,currency,mode,created_at,updated_at,order_id",
  });
  const pmt = (pmtRes.data ?? [])[0] as {
    status: string; amount: string; currency: string;
    mode: string | null; created_at: string; updated_at: string; order_id: string;
  } | undefined;

  if (!pmt) return json({ error: "not_found" }, 404);

  // Fetch order status (minimal — only what the UI needs)
  const ordRes = await db("/hyssop_orders", {
    id: `eq.${pmt.order_id}`,
    select: "order_number,status,payment_status,created_at",
  });
  const ord = (ordRes.data ?? [])[0] as {
    order_number: number; status: string;
    payment_status: string; created_at: string;
  } | undefined;

  // Determine how long since order was created (for expiry UX)
  const ageMs = ord ? Date.now() - new Date(ord.created_at).getTime() : 0;
  const expiresInMs = Math.max(0, 60 * 60 * 1000 - ageMs); // 1-hour window

  return json({
    tx_ref: txRef,
    payment_status: pmt.status,         // pending | success | failed | expired
    order_status: ord?.status ?? null,  // pending | confirmed | cancelled | ...
    amount: Number(pmt.amount),
    currency: pmt.currency,
    order_number: ord?.order_number ?? null,
    expires_in_ms: expiresInMs,
    paid: pmt.status === "success" && ord?.payment_status === "paid",
  });
});
