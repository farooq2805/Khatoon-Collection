/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import { API_URL } from "@/lib/adminAuth";
import { getTracking, normalizePhone, parseOrderId } from "@/lib/orderTracking";

// Customer order tracking. Order numbers run in sequence, so a number alone is
// never enough: the caller proves the order is theirs with the phone number used
// at checkout, or with their account login. The answer leaves out the name,
// address, phone and email.

type Lookup = { found: any | null; unavailable: boolean };

async function lookup(path: string, headers: Record<string, string> = {}): Promise<Lookup> {
  try {
    const res = await fetch(`${API_URL}${path}`, { headers, cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (res.status >= 500 || res.status === 429) return { found: null, unavailable: true };
    const body = await res.json().catch(() => null);
    if (!res.ok || body?.success === false) return { found: null, unavailable: false };
    const order = body?.data?.order ?? body?.data ?? body;
    return { found: order && typeof order === "object" ? order : null, unavailable: false };
  } catch {
    return { found: null, unavailable: true };
  }
}

// Failed lookups per phone number: stops someone trying a known phone number
// against every order number. Not per IP, which a proxy in front would share.
const WINDOW_MS = 15 * 60_000;
const MAX_FAILS = 10;
const fails = new Map<string, { count: number; until: number }>();

function isBlocked(phone: string): boolean {
  const f = fails.get(phone);
  return !!f && f.until > Date.now() && f.count >= MAX_FAILS;
}

function recordFail(phone: string) {
  const now = Date.now();
  if (fails.size > 5000) for (const [k, v] of fails) if (v.until <= now) fails.delete(k);
  const f = fails.get(phone);
  if (f && f.until > now) f.count++;
  else fails.set(phone, { count: 1, until: now + WINDOW_MS });
}

const reply = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const orderId = parseOrderId(body?.orderNumber);
  const phone = normalizePhone(body?.phone);
  const auth = request.headers.get("authorization");
  const signedIn = !!auth?.startsWith("Bearer ");

  if (!orderId) return reply({ success: false, error: "Enter your order number, for example KC-ORD-001234." }, 400);
  if (!phone && !signedIn) return reply({ success: false, error: "Enter the 10-digit phone number used for the order." }, 400);

  if (phone && isBlocked(phone)) return reply({ success: false, error: "Too many attempts. Please try again in 15 minutes." }, 429);

  try {
    const [saved, result] = await Promise.all([
      getTracking(orderId),
      signedIn && !phone
        ? lookup(`/checkout/order/${orderId}`, { Authorization: auth! })
        : lookup(`/checkout/public/${orderId}?phone=${phone}`),
    ]);

    // The store API only matches some orders by phone; the team's tracking entry
    // carries the order's phone numbers too, so orders with a code match either way.
    const order = result.found;
    const phoneMatches = !!phone && !!saved?.phones.includes(phone);
    if (!order && !phoneMatches) {
      if (result.unavailable) return reply({ success: false, error: "We couldn't check your order right now. Please try again in a few minutes." }, 503);
      if (phone) recordFail(phone);
      return reply({ success: false, error: "No order matches that order number and phone number." }, 404);
    }

    const items = order?.orderItems ?? order?.items;
    return reply({
      success: true,
      data: {
        orderNumber: "KC-ORD-" + String(orderId).padStart(6, "0"),
        // A code means the parcel is with the courier, even if the status wasn't changed
        status: saved && ["Pending", "Confirmed"].includes(order?.status) ? "Shipped" : order?.status ?? null,
        paymentStatus: order?.paymentStatus ?? null,
        orderDate: order?.orderDate ?? order?.createdAt ?? null,
        items: Array.isArray(items)
          ? items.map((i: any) => ({
              name: i.productName ?? i.name ?? "Item",
              variant: typeof i.variantLabel === "string" ? i.variantLabel : null,
              quantity: Number(i.quantity) || 1,
            }))
          : [],
        courier: saved?.courier ?? null,
        trackingNumber: saved?.trackingNumber ?? order?.awbNumber ?? order?.trackingCode ?? null,
        trackingUrl: saved?.trackingUrl ?? order?.trackingUrl ?? null,
      },
    });
  } catch (error) {
    console.error("Track order failed:", error);
    return reply({ success: false, error: "We couldn't check your order right now. Please try again in a few minutes." }, 503);
  }
}
