/* eslint-disable @typescript-eslint/no-explicit-any */
import { db, ensureStorefrontSchema } from "@/lib/db";

// Tracking codes the store team types in the admin dashboard. The order itself
// lives in the store API; this only adds the courier and code to it.

export type Tracking = {
  orderId: number;
  courier: string | null;
  trackingNumber: string;
  trackingUrl: string | null;
  updatedAt: string;
  /** Phone numbers on the order, so the customer can be recognised. Admin/server only. */
  phones: string[];
};

function toTracking(r: any): Tracking {
  return {
    orderId: Number(r.order_id),
    courier: r.courier,
    trackingNumber: r.tracking_number,
    trackingUrl: r.tracking_url,
    updatedAt: r.updated_at,
    phones: r.phones,
  };
}

/** Accepts 1927, #ORD-001927 or KC-ORD-001927. */
export function parseOrderId(input: unknown): number | null {
  const m = String(input ?? "").trim().match(/^#?(?:(?:KC-?)?ORD-?)?(\d{1,9})$/i);
  const id = m ? Number(m[1]) : 0;
  return id > 0 ? id : null;
}

/** Last 10 digits of an Indian mobile number, or null. */
export function normalizePhone(input: unknown): string | null {
  const digits = String(input ?? "").replace(/\D/g, "").slice(-10);
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export async function listTracking(): Promise<Tracking[]> {
  await ensureStorefrontSchema();
  const { rows } = await db().query(`SELECT * FROM storefront.order_tracking`);
  return rows.map(toTracking);
}

export async function getTracking(orderId: number): Promise<Tracking | null> {
  await ensureStorefrontSchema();
  const { rows } = await db().query(`SELECT * FROM storefront.order_tracking WHERE order_id = $1`, [orderId]);
  return rows[0] ? toTracking(rows[0]) : null;
}

export async function saveTracking(t: Omit<Tracking, "updatedAt">): Promise<void> {
  await ensureStorefrontSchema();
  await db().query(
    `INSERT INTO storefront.order_tracking (order_id, courier, tracking_number, tracking_url, phones)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (order_id) DO UPDATE
        SET courier = EXCLUDED.courier, tracking_number = EXCLUDED.tracking_number,
            tracking_url = EXCLUDED.tracking_url, phones = EXCLUDED.phones, updated_at = now()`,
    [t.orderId, t.courier, t.trackingNumber, t.trackingUrl, t.phones]
  );
}

export async function deleteTracking(orderId: number): Promise<void> {
  await ensureStorefrontSchema();
  await db().query(`DELETE FROM storefront.order_tracking WHERE order_id = $1`, [orderId]);
}
