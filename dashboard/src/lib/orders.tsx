import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { api, STORE_URL } from "./api";

export type OrderItem = {
  id: number;
  quantity: number;
  unitPrice: string | number;
  productName: string;
  variantLabel?: string | null;
  sku?: string | null;
  imageUrl?: string | null;
};

export type Order = {
  id: number;
  orderNo?: string;
  totalAmount: string | number;
  paidAmount?: string | number | null;
  shippingFee?: string | number | null;
  couponCode?: string | null;
  couponDiscount?: string | number | null;
  status: string;
  paymentStatus: string;
  paymentMethod?: string | null;
  shipmentStatus?: string | null;
  trackingCode?: string | null;
  trackingUrl?: string | null;
  awbNumber?: string | null;
  courier?: string | null;
  /** The tracking code was typed in this dashboard (not left over from the store API). */
  hasSavedTracking?: boolean;
  customerName?: string | null;
  customerEmail?: string | null;
  guestPhone?: string | null;
  shippingAddress?: string | null;
  shippingCity?: string | null;
  shippingCountry?: string | null;
  shippingPostalCode?: string | null;
  paymentLink?: string | null;
  recoverySent?: boolean;
  orderDate: string;
  updatedAt?: string;
  user?: { id: number; firstName?: string; lastName?: string; email?: string; phone?: string } | null;
  orderItems: OrderItem[];
  payments?: { id: number; paymentStatus: string; paymentMethod?: string; razorpayPaymentId?: string; amount: string | number; createdAt: string }[];
};

export const ORDER_STATUSES = ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"] as const;

export const isPaid = (o: Order) => o.paymentStatus === "Paid" && o.status !== "Cancelled";

/** Paid, confirmed and recent. Older "Confirmed" orders were shipped without a status update. */
export const TO_SHIP_DAYS = 14;
export const isToShip = (o: Order) =>
  o.paymentStatus === "Paid" && o.status === "Confirmed" && Date.now() - new Date(o.orderDate).getTime() < TO_SHIP_DAYS * 86400e3;

/** Checkout started but never paid (unpaid orders are auto-cancelled after 30 min). */
export const isUnpaidAttempt = (o: Order) => o.paymentStatus !== "Paid" && o.paymentStatus !== "Refunded";
export const customerName = (o: Order) =>
  o.customerName || [o.user?.firstName, o.user?.lastName].filter(Boolean).join(" ") || "Guest";
export const customerPhone = (o: Order) => o.guestPhone || o.user?.phone || null;
export const customerEmail = (o: Order) => o.customerEmail || o.user?.email || null;

/** Every phone number on the order; signed-in checkouts keep theirs in the address text. */
export const orderPhones = (o: Order): string[] =>
  [o.guestPhone, o.user?.phone, ...(o.shippingAddress?.match(/\b[6-9]\d{9}\b/g) || [])].filter((p): p is string => !!p);

const hasTracking = (o: Order) => !!(o.trackingCode || o.awbNumber);

/** Shipped, but the customer has no tracking code to follow. */
export const needsTracking = (o: Order) => o.status === "Shipped" && !hasTracking(o);

/** Ready for a tracking code: waiting to ship, or shipped without one. */
export const canAddTracking = (o: Order) => needsTracking(o) || (isToShip(o) && !hasTracking(o));

type SavedTracking = { orderId: number; courier: string | null; trackingNumber: string; trackingUrl: string | null };

type OrdersState = { orders: Order[]; loading: boolean; error: string | null; trackingError: string | null; refresh: () => Promise<void> };
const OrdersContext = createContext<OrdersState | null>(null);

/** Loads all orders once and shares them between pages; refresh after edits. */
export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [trackingError, setTrackingError] = useState<string | null>(null);
  const savedTracking = useRef<Map<number, SavedTracking> | null>(null);

  const refresh = useCallback(async () => {
    try {
      setError(null);
      const [res, tracking] = await Promise.all([
        api<{ data: Order[] }>("/orders/admin/all"),
        // Orders still load if tracking can't
        api<{ data: SavedTracking[] }>("/api/tracking", { base: STORE_URL }).catch(() => null),
      ]);
      if (tracking) savedTracking.current = new Map(tracking.data.map((t) => [t.orderId, t]));
      setTrackingError(savedTracking.current ? null : "Tracking codes could not be loaded. Refresh the page to try again.");
      setOrders(
        (Array.isArray(res.data) ? res.data : []).map((o) => {
          const t = savedTracking.current?.get(o.id);
          return t ? { ...o, courier: t.courier, trackingCode: t.trackingNumber, trackingUrl: t.trackingUrl, hasSavedTracking: true } : o;
        })
      );
    } catch (e: any) {
      setError(e.message || "Could not load orders");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
    const t = setInterval(refresh, 60_000); // new orders appear within a minute
    return () => clearInterval(t);
  }, [refresh]);

  return <OrdersContext.Provider value={{ orders, loading, error, trackingError, refresh }}>{children}</OrdersContext.Provider>;
}

export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error("useOrders outside OrdersProvider");
  return ctx;
}
