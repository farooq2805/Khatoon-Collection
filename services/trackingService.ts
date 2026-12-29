import { getToken } from "@/lib/storage";

export type TrackedOrder = {
  orderNumber: string;
  /** null when the store API didn't return the order, only its tracking code */
  status: string | null;
  paymentStatus: string | null;
  orderDate: string | null;
  items: { name: string; variant: string | null; quantity: number }[];
  courier: string | null;
  trackingNumber: string | null;
  trackingUrl: string | null;
};

/** With a phone number: public lookup. Without: the signed-in customer's own order. */
export async function trackOrder(orderNumber: string | number, phone?: string): Promise<TrackedOrder> {
  const token = phone ? null : getToken();
  const res = await fetch("/api/track", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify({ orderNumber: String(orderNumber), phone }),
  });
  const body = await res.json().catch(() => null);
  if (!res.ok || !body?.success) throw new Error(body?.error || "We couldn't check your order right now. Please try again.");
  return body.data;
}
