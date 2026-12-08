// create-checkout — creates the order in the database (hyssop_create_order),
// initializes a Chapa hosted checkout, stores checkout_url, returns it to the browser.
//
// Environment (Supabase Edge Function secrets / injected):
//   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY  (injected)
//   CHAPA_SECRET_KEY, CHAPA_MODE
//   SITE_URL (optional, fallback https://hyssopherbs.com)

import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const CHAPA_KEY = Deno.env.get("CHAPA_SECRET_KEY") ?? "";
const CHAPA_MODE = (Deno.env.get("CHAPA_MODE") ?? "test").toLowerCase();
const CHAPA_BASE = "https://api.chapa.co/v1";
const SITE_URL = Deno.env.get("SITE_URL") ?? "https://hyssopherbs.com";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, apikey, Authorization",
};

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...CORS_HEADERS },
  });
}

// ── PostgREST (service role — bypasses RLS, server-side only) ──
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
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  return { status: res.status, data };
}

// ── Rate limiting (order_rate_limits table, 10 orders / hour / IP) ──
async function rateLimited(ip: string): Promise<boolean> {
  const { data } = await db("/order_rate_limits", "GET", undefined, {
    ip: `eq.${ip}`,
    select: "count,window_start",
  });
  const row = (data ?? [])[0] as { count: number; window_start: string } | undefined;
  if (!row) {
    await db("/order_rate_limits", "POST", [{ ip, count: 1, window_start: new Date().toISOString() }]);
    return false;
  }
  const fresh = Date.now() - new Date(row.window_start).getTime() < 3_600_000;
  if (fresh && row.count >= 10) return true;
  await db("/order_rate_limits", "PATCH", {
    count: fresh ? row.count + 1 : 1,
    ...(fresh ? {} : { window_start: new Date().toISOString() }),
  }, { ip: `eq.${ip}` });
  return false;
}

// ── Phone normalization to E.164 (DB constraint: ^\+[1-9][0-9]{7,14}$) ──
function normalizePhone(raw: string): string | null {
  const plus = raw.replace(/[^\d+]/g, "");
  if (plus.startsWith("+")) return /^\+[1-9][0-9]{7,14}$/.test(plus) ? plus : null;
  const d = raw.replace(/\D/g, "");
  if (/^251[79]\d{8}$/.test(d)) return `+${d}`;
  if (/^0[79]\d{8}$/.test(d)) return `+251${d.slice(1)}`;
  if (/^[1-9]\d{7,14}$/.test(d)) return `+${d}`; // already includes country code
  return null;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS_HEADERS });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  if (!SUPABASE_URL || !SERVICE_KEY) return json({ error: "db_not_configured" }, 500);
  if (!CHAPA_KEY) return json({ error: "chapa_not_configured" }, 500);
  if (CHAPA_MODE === "live" && CHAPA_KEY.startsWith("CHASECK_TEST")) {
    return json({ error: "test_key_with_live_mode" }, 403);
  }

  const ip =
    (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() ||
    req.headers.get("cf-connecting-ip") ||
    "unknown";
  if (await rateLimited(ip)) return json({ error: "too_many_requests" }, 429);

  let body: any;
  try {
    body = await req.json();
  } catch {
    return json({ error: "invalid_json" }, 400);
  }

  const { name, email, phone, address, note, items, currency } = body ?? {};

  if (!name || !email || !phone || !address) {
    return json({ error: "missing_fields", fields: ["name", "email", "phone", "address"] }, 400);
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(email))) {
    return json({ error: "invalid_email" }, 400);
  }
  const e164 = normalizePhone(String(phone));
  if (!e164) {
    return json({ error: "invalid_phone", hint: "Include country code, e.g. +2519xxxxxxxx" }, 400);
  }
  if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
    return json({ error: "invalid_items" }, 400);
  }
  for (const it of items) {
    if (!UUID_RE.test(String(it?.product_id ?? "")) || !Number.isInteger(it?.quantity) || it.quantity < 1 || it.quantity > 99) {
      return json({ error: "invalid_item", item: it }, 400);
    }
  }

  // Chapa settles in ETB only. USD/international orders keep the WhatsApp flow.
  if (currency && currency !== "ETB") {
    return json({ ok: false, error: "currency_not_supported_by_chapa", currency }, 400);
  }

  // 1. Create the order (reserves stock, creates customer + payment slot with tx_ref)
  const rpc = await db("/rpc/hyssop_create_order", "POST", {
    p_customer_name: String(name).slice(0, 200),
    p_customer_phone: e164,
    p_customer_email: String(email).slice(0, 200),
    p_address: String(address).slice(0, 500),
    p_note: note ? String(note).slice(0, 1000) : null,
    p_source: "website",
    p_payment_method: "chapa",
    p_items: items.map((i: any) => ({ product_id: i.product_id, quantity: i.quantity })),
    p_currency: "ETB",
  });
  if (rpc.status !== 200 || !rpc.data?.tx_ref) {
    return json({ ok: false, error: "order_failed", detail: rpc.data?.message ?? rpc.data }, 502);
  }
  const order = rpc.data;

  // 2. Initialize Chapa hosted checkout
  const nameParts = String(name).trim().split(/\s+/);
  const firstName = (nameParts[0] ?? "Customer").slice(0, 100);
  const lastName = (nameParts.length > 1 ? nameParts[nameParts.length - 1] : firstName).slice(0, 100);

  const origin = req.headers.get("origin");
  const base = origin && /^https?:\/\//.test(origin) ? origin : SITE_URL;
  const callbackUrl = `${base}/thank-you?tx_ref=${encodeURIComponent(order.tx_ref)}&order=${order.order_number}`;

  // Chapa requires local 10-digit format (09xxxxxxxx / 07xxxxxxxx) if provided
  const chapaPhone = e164.startsWith("+251")
    ? `0${e164.slice(4)}`
    : null; // non-Ethiopian numbers: omit, Chapa only accepts ET local format

  let checkoutUrl: string | null = null;
  let chapaDetail: any = null;
  try {
    const chapaRes = await fetch(`${CHAPA_BASE}/transaction/initialize`, {
      method: "POST",
      headers: { Authorization: `Bearer ${CHAPA_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: Number(order.total),
        currency: "ETB",
        email: String(email),
        first_name: firstName,
        last_name: lastName,
        ...(chapaPhone ? { phone_number: chapaPhone } : {}),
        tx_ref: order.tx_ref,
        callback_url: callbackUrl,
        customization: {
          title: "Hyssop Herbs & Wellness",
          description: `Order HY-${order.order_number} — organic herbal products`,
        },
      }),
    });
    chapaDetail = await chapaRes.json().catch(() => null);
    if (chapaRes.ok && chapaDetail?.status === "success" && chapaDetail?.data?.checkout_url) {
      checkoutUrl = chapaDetail.data.checkout_url;
    }
  } catch (err) {
    chapaDetail = { message: String(err) };
  }

  if (!checkoutUrl) {
    // Order is saved & stock reserved (released after 1h by pg_cron if unpaid).
    // Frontend should offer the WhatsApp fallback with these details.
    return json({
      ok: false,
      error: "chapa_init_failed",
      detail: chapaDetail?.message ?? "Chapa initialization failed",
      order_id: order.order_id,
      order_number: order.order_number,
      tx_ref: order.tx_ref,
      total: order.total,
      currency: order.currency,
      whatsapp_fallback: true,
    });
  }

  // 3. Store the checkout link
  await db("/hyssop_payments", "PATCH", { checkout_url: checkoutUrl }, { tx_ref: `eq.${order.tx_ref}` });

  return json({
    ok: true,
    order_id: order.order_id,
    order_number: order.order_number,
    tx_ref: order.tx_ref,
    checkout_url: checkoutUrl,
    total: order.total,
    currency: order.currency,
    shop: order.shop_name,
  });
});
