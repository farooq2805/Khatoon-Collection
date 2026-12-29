"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import TrackingDetails from "@/components/TrackingDetails";
import { trackOrder, type TrackedOrder } from "@/services/trackingService";

const STATUS_TEXT: Record<string, string> = {
  Pending: "We have received your order.",
  Confirmed: "Your order is confirmed. We are getting it ready to ship.",
  Shipped: "Your order is on its way.",
  Delivered: "Your order has been delivered.",
  Cancelled: "This order was cancelled.",
};

const INPUT =
  "mt-1.5 block h-12 w-full rounded-xl border border-gray-300 bg-white px-4 text-base text-gray-900 outline-none focus:border-[#b83d78] focus:ring-2 focus:ring-[#f57bb4]/40";

export default function TrackOrderClient({ initialOrder }: { initialOrder: string }) {
  const [orderNumber, setOrderNumber] = useState(initialOrder);
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<TrackedOrder | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setOrder(null);
    try {
      setOrder(await trackOrder(orderNumber, phone));
    } catch (err) {
      setError(err instanceof Error ? err.message : "We couldn't check your order right now. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-[70vh] bg-white px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-lg">
        <h1 className="font-serif text-3xl text-gray-900 sm:text-4xl">Track your order</h1>
        <p className="mt-3 text-base text-gray-600">Enter the order number from your confirmation email and the phone number you gave at checkout.</p>

        <form onSubmit={submit} className="mt-8 space-y-5">
          <label className="block text-sm font-semibold text-gray-800">
            Order number
            <input className={INPUT} value={orderNumber} onChange={(e) => setOrderNumber(e.target.value)} placeholder="KC-ORD-001234" autoComplete="off" maxLength={20} required />
          </label>
          <label className="block text-sm font-semibold text-gray-800">
            Phone number
            <input className={INPUT} type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit mobile number" maxLength={16} required />
          </label>
          <button type="submit" disabled={loading} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-black text-sm font-semibold text-white hover:bg-gray-800 disabled:opacity-60">
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? "Checking…" : "Track order"}
          </button>
        </form>

        <div aria-live="polite">
          {error && (
            <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-800">
              <p className="font-semibold">{error}</p>
              <p className="mt-1">
                Ordered while signed in? See <Link href="/account" className="font-semibold underline">My Orders</Link>, or <Link href="/contact" className="font-semibold underline">contact us</Link>.
              </p>
            </div>
          )}

          {order && <Result order={order} />}
        </div>
      </div>
    </main>
  );
}

function Result({ order }: { order: TrackedOrder }) {
  const cancelled = order.status === "Cancelled";
  const hasTracking = !cancelled && !!(order.trackingNumber || order.trackingUrl);
  return (
    <section className="mt-8 divide-y divide-gray-200 rounded-2xl border border-gray-200 px-5">
      <div className="py-5">
        <div className="text-sm text-gray-600">{order.orderNumber}</div>
        <h2 className="mt-1 text-xl font-semibold text-gray-900">{order.status ?? "Tracking code added"}</h2>
        {order.status && STATUS_TEXT[order.status] && <p className="mt-1 text-sm text-gray-600">{STATUS_TEXT[order.status]}</p>}
      </div>

      {!cancelled && order.status !== "Delivered" && !hasTracking && (
        <p className="py-5 text-sm text-gray-600">Your tracking code will appear here once we hand your order to the courier.</p>
      )}
      {hasTracking && (
        <div className="py-5">
          <TrackingDetails {...order} />
        </div>
      )}

      {order.items.length > 0 && (
        <ul className="space-y-2 py-5 text-sm text-gray-800">
          {order.items.map((it, i) => (
            <li key={i} className="flex justify-between gap-4">
              <span>
                {it.name}
                {it.variant && <span className="text-gray-500"> ({it.variant})</span>}
              </span>
              <span className="flex-none text-gray-500">Qty {it.quantity}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
