// payment-checker
// Can be called manually (HTTP POST) or by pg_cron / n8n as a scheduled job.
// 1. Finds all hyssop_payments that are still "pending" and older than 55 minutes
//    (pg_cron cancels at 60min — this gives a 5-min window to try Chapa verify first).
// 2. Checks each with Chapa verify — if paid, confirms the order (recovery path).
// 3. If still unpaid, marks expired and cancels (stock is released by hyssop_cancel_order).
//
// Protected: requires the Supabase service-role key in the Authorization header
// (or the internal SUPABASE_SERVICE_ROLE_KEY when called from pg_cron via net.http_post).

import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const SUPABASE_URL    = Deno.env.get("SUPABASE_URL") ?? "";
const SERVICE_KEY     = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const CHAPA_KEY       = Deno.env.get("CHAPA_SECRET_KEY") ?? "";
const CHAPA_BASE      = "https://api.chapa.co/v1";
// Internal shared secret for cron / n8n calls — set this in Supabase secrets as CHECKER_SECRET
const CHECKER_SECRET  = Deno.env.get("CHECKER_SECRET") ?? SERVICE_KEY.slice(0, 32);

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status, headers: { "Content-Type": "application/json" },
  });
}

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
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  // Simple auth check
  const authHeader = req.headers.get("authorization") ?? "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : authHeader;
  if (!token || (token !== SERVICE_KEY && token !== CHECKER_SECRET)) {
    return json({ error: "unauthorized" }, 401);
  }

  if (!CHAPA_KEY) return json({ error: "chapa_not_configured" }, 500);

  // Find payments that are pending and 55–65 minutes old (before pg_cron's 60-min cancel)
  const pendingRes = await db("/hyssop_payments", "GET", undefined, {
    status: "eq.pending",
    select: "id,tx_ref,order_id,amount,currency",
    // Orders created between 55 and 90 minutes ago
    created_at: `lt.${new Date(Date.now() - 55 * 60 * 1000).toISOString()}`,
  });

  const pending = (pendingRes.data ?? []) as Array<{
    id: string; tx_ref: string; order_id: string; amount: string; currency: string;
  }>;

  if (pending.length === 0) return json({ ok: true, checked: 0, recovered: 0, expired: 0 });

  let recovered = 0;
  let expired = 0;

  for (const pmt of pending) {
    try {
      // Check with Chapa — maybe payment came in but webhook was delayed
      const verifyRes = await fetch(`${CHAPA_BASE}/transaction/verify/${encodeURIComponent(pmt.tx_ref)}`, {
        headers: { Authorization: `Bearer ${CHAPA_KEY}` },
      });
      const vBody = await verifyRes.json().catch(() => null);

      if (verifyRes.ok && vBody?.status === "success" && vBody?.data?.status === "success") {
        // Payment exists and succeeded — recover it
        const verifyData = vBody.data;
        const chapaMode = (verifyData?.mode ?? "test").toLowerCase();

        await db("/hyssop_payments", "PATCH", {
          status: "success",
          mode: chapaMode,
          provider_reference: verifyData?.reference ?? null,
          raw: verifyData,
          updated_at: new Date().toISOString(),
        }, { tx_ref: `eq.${pmt.tx_ref}` });

        await db("/hyssop_orders", "PATCH", {
          payment_status: "paid",
          updated_at: new Date().toISOString(),
        }, { id: `eq.${pmt.order_id}` });

        await db("/rpc/hyssop_confirm_order", "POST", {
          p_order_id: pmt.order_id,
          p_paid: true,
        });

        console.log("payment-checker: recovered late payment", pmt.tx_ref);
        recovered++;
      } else {
        // Still unpaid — expire it and cancel order (releases stock)
        await db("/hyssop_payments", "PATCH", {
          status: "expired",
          updated_at: new Date().toISOString(),
        }, { tx_ref: `eq.${pmt.tx_ref}` });

        await db("/rpc/hyssop_cancel_order", "POST", { p_order_id: pmt.order_id });

        console.log("payment-checker: expired unpaid order", pmt.tx_ref);
        expired++;
      }
    } catch (err) {
      console.error("payment-checker: error processing", pmt.tx_ref, err);
    }
  }

  return json({ ok: true, checked: pending.length, recovered, expired });
});
