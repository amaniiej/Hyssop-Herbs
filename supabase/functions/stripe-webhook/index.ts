import { serve } from "https://deno.land/std@0.177.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import Stripe from "https://esm.sh/stripe@14?target=deno";

const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") ?? "", {
  apiVersion: "2024-04-10",
  httpClient: Stripe.createFetchHttpClient(),
});

const supabase = createClient(
  Deno.env.get("SUPABASE_URL") ?? "",
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
);

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, stripe-signature",
};

serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: CORS_HEADERS });
  }

  const signature = req.headers.get("stripe-signature");
  const webhookSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET") ?? "";

  if (!signature) {
    return new Response("Missing stripe-signature header", { status: 400 });
  }

  let event: Stripe.Event;
  try {
    const body = await req.text();
    event = await stripe.webhooks.constructEventAsync(body, signature, webhookSecret);
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return new Response(`Webhook Error: ${err instanceof Error ? err.message : String(err)}`, { status: 400 });
  }

  // Only handle completed checkout sessions
  if (event.type !== "checkout.session.completed") {
    return new Response(JSON.stringify({ received: true }), {
      headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
    });
  }

  const session = event.data.object as Stripe.Checkout.Session;

  // ── Resolve user ID ──────────────────────────────────────────────────────────
  // PREFERRED: read client_reference_id set to the Supabase user UUID at checkout
  // creation time. This is cryptographically safe — it comes from the verified
  // Stripe event object, never from user-controlled input.
  const userId = session.client_reference_id ?? null;

  // FALLBACK: email matching (used only if client_reference_id wasn't set)
  // Email comes from the verified Stripe session object (safe), NOT from the
  // raw request body before signature verification.
  const customerEmail = userId
    ? null
    : (session.customer_details?.email ?? null);

  if (!userId && !customerEmail) {
    console.error("No user identifier found on session:", session.id);
    return new Response("No user identifier", { status: 400 });
  }

  let targetUserId: string | null = userId;

  if (!targetUserId && customerEmail) {
    // Email fallback — look up by email using admin API
    const { data: userData, error: userError } = await supabase.auth.admin.listUsers();
    if (userError) {
      console.error("Failed to list users:", userError);
      return new Response("Internal error", { status: 500 });
    }
    const user = userData.users.find(
      (u) => u.email?.toLowerCase() === customerEmail.toLowerCase()
    );
    if (!user) {
      console.warn("No Supabase user found for email:", customerEmail);
      return new Response(JSON.stringify({ received: true, warning: "user not found" }), {
        headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
      });
    }
    targetUserId = user.id;
  }

  // Grant academy access — service role bypasses RLS intentionally here
  const { error: updateError } = await supabase
    .from("profiles")
    .update({ has_academy_access: true })
    .eq("id", targetUserId);

  if (updateError) {
    console.error("Failed to update profile:", updateError);
    return new Response("Database update failed", { status: 500 });
  }

  console.log(`Academy access granted to uid: ${targetUserId}`);

  return new Response(JSON.stringify({ received: true, granted: true }), {
    headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
  });
});
