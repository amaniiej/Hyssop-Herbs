// ─────────────────────────────────────────────────────────
// Chapa checkout client — talks to the Supabase edge functions:
//   POST /functions/v1/create-checkout   → creates order + Chapa hosted checkout
//   GET  /functions/v1/payment-status    → polled by the thank-you page
// If anything fails, the caller falls back to the WhatsApp flow.
// ─────────────────────────────────────────────────────────

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL ?? "").replace(/\/$/, "");
const SUPABASE_ANON = import.meta.env.VITE_SUPABASE_ANON_KEY ?? "";

export const supabaseConfigured = !!(
  SUPABASE_URL &&
  SUPABASE_ANON &&
  SUPABASE_URL !== "YOUR_SUPABASE_PROJECT_URL"
);

// ── Catalog ──
export interface CatalogProduct {
  uuid: string;          // hyssop_products.id — required for online payment
  title: string;
  amharic?: string;      // Amharic name — rendered under the English title
  scientific?: string;   // Scientific name — shown on cards and in the modal
  description: string;
  image: string;
  category: string;
  priceEtb: number;
  priceUsd: number;
}

/**
 * Loads the live catalog from Supabase (hyssop_products + product_prices).
 * Both tables have anon SELECT policies. Returns [] on any failure.
 */
export async function loadCatalog(): Promise<CatalogProduct[]> {
  if (!supabaseConfigured) return [];
  try {
    const [prodRes, priceRes] = await Promise.all([
      fetch(`${SUPABASE_URL}/rest/v1/hyssop_products?select=id,name,amharic_name,scientific_name,description,image_url&is_active=eq.true&order=name.asc`, {
        headers: { apikey: SUPABASE_ANON, Authorization: `Bearer ${SUPABASE_ANON}` },
      }),
      fetch(`${SUPABASE_URL}/rest/v1/product_prices?select=product_id,currency,unit_price`, {
        headers: { apikey: SUPABASE_ANON, Authorization: `Bearer ${SUPABASE_ANON}` },
      }),
    ]);
    if (!prodRes.ok || !priceRes.ok) return [];
    const products: Array<{ id: string; name: string; amharic_name: string | null; scientific_name: string | null; description: string | null; image_url: string | null }> = await prodRes.json();
    const prices: Array<{ product_id: string; currency: string; unit_price: string }> = await priceRes.json();

    const etb = new Map<string, number>();
    const usd = new Map<string, number>();
    for (const p of prices) {
      if (p.currency === "ETB") etb.set(p.product_id, Number(p.unit_price));
      if (p.currency === "USD") usd.set(p.product_id, Number(p.unit_price));
    }

    return products
      .filter(p => etb.has(p.id))
      .map(p => ({
        uuid: p.id,
        title: p.name,
        amharic: p.amharic_name ?? undefined,
        scientific: p.scientific_name ?? undefined,
        description: p.description ?? "",
        image: p.image_url ?? "/images/hysspo-bg-preview.webp",
        category: "Medicinal Herbs",
        priceEtb: etb.get(p.id)!,
        priceUsd: usd.get(p.id) ?? 0,
      }));
  } catch {
    return [];
  }
}

// ── create-checkout ──
export interface CheckoutItem {
  product_id: string;
  quantity: number;
}

export interface CheckoutRequest {
  name: string;
  email: string;
  phone: string;
  address: string;
  note?: string;
  items: CheckoutItem[];
}

export interface CheckoutSuccess {
  ok: true;
  order_id: string;
  order_number: number;
  tx_ref: string;
  checkout_url: string;
  total: number;
  currency: string;
  shop?: string;
}

export interface CheckoutFailure {
  ok: false;
  error: string;
  detail?: string;
  // present when the order was saved but Chapa could not start:
  order_id?: string;
  order_number?: number;
  tx_ref?: string;
  total?: number;
  currency?: string;
  whatsapp_fallback?: boolean;
}

/**
 * Calls the create-checkout edge function.
 * NEVER throws — network/parse errors come back as CheckoutFailure so the
 * caller can always offer the WhatsApp fallback.
 */
export async function createCheckout(req: CheckoutRequest): Promise<CheckoutSuccess | CheckoutFailure> {
  try {
    const res = await fetch(`${SUPABASE_URL}/functions/v1/create-checkout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(supabaseConfigured ? { apikey: SUPABASE_ANON, Authorization: `Bearer ${SUPABASE_ANON}` } : {}),
      },
      body: JSON.stringify({
        name: req.name,
        email: req.email,
        phone: req.phone,
        address: req.address,
        note: req.note,
        items: req.items,
        currency: "ETB",
      }),
    });
    const body = await res.json().catch(() => ({ ok: false, error: "bad_response" }));
    if (body?.ok === true && body?.checkout_url) return body as CheckoutSuccess;
    return (body ?? { ok: false, error: `http_${res.status}` }) as CheckoutFailure;
  } catch {
    return { ok: false, error: "network_error" };
  }
}

// ── payment-status (polled by the thank-you page) ──
export interface PaymentStatus {
  tx_ref: string;
  payment_status: string; // pending | success | failed | expired
  order_status: string | null;
  amount: number;
  currency: string;
  order_number: number | null;
  expires_in_ms: number;
  paid: boolean;
}

export async function fetchPaymentStatus(txRef: string): Promise<PaymentStatus | null> {
  try {
    const res = await fetch(
      `${SUPABASE_URL}/functions/v1/payment-status?tx_ref=${encodeURIComponent(txRef)}`,
      {
        headers: supabaseConfigured
          ? { apikey: SUPABASE_ANON, Authorization: `Bearer ${SUPABASE_ANON}` }
          : {},
      },
    );
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

// ── WhatsApp fallback link ──
export function buildWhatsAppOrderUrl(
  whatsappNumber: string,
  info: {
    orderId: string;
    name: string;
    email: string;
    phone: string;
    location: string;
    items: string;
    total?: string;
    notes?: string;
  },
): string {
  const num = whatsappNumber.replace(/[^0-9]/g, "");
  const lines = [
    "🌿 *HYSSOP HERBS - NEW ORDER* 🌿",
    "----------------------------------------",
    `*Order ID:* ${info.orderId}`,
    `*Customer:* ${info.name}`,
    `*Email:* ${info.email}`,
    `*Phone:* ${info.phone}`,
    `*Location:* ${info.location}`,
    "",
    "*Items Ordered:*",
    info.items,
  ];
  if (info.total) {
    lines.push("", `*Total Amount:* ${info.total}`);
  }
  lines.push(
    `*Notes:* ${info.notes || "None"}`,
    "----------------------------------------",
    "Please reply to confirm payment and shipping details. Thank you!",
  );
  return `https://wa.me/${num}?text=${encodeURIComponent(lines.join("\n"))}`;
}
