import { useState } from "react";
import { Check, ExternalLink, Loader2 } from "lucide-react";
import { api, STORE_URL } from "../lib/api";
import { orderPhones, useOrders, type Order } from "../lib/orders";
import { COURIERS, courierUrl } from "../lib/tracking";
import { ErrorNote } from "./ui";

const OTHER = "Other";

/** Type the courier's tracking code for an order; the customer sees it on the store's Track Order page. */
export function TrackingCard({ order, markShipped }: { order: Order; markShipped?: () => Promise<void> }) {
  const { refresh } = useOrders();
  const saved = order.trackingCode || order.awbNumber || "";
  const knownCourier = !order.courier || COURIERS.some((c) => c.name === order.courier);

  const [courier, setCourier] = useState(knownCourier ? order.courier || "" : OTHER);
  const [otherName, setOtherName] = useState(knownCourier ? "" : order.courier || "");
  const [code, setCode] = useState(saved);
  const [link, setLink] = useState(order.trackingUrl || "");
  const [busy, setBusy] = useState<"save" | "ship" | "remove" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  // Fill in the courier's link, unless the team typed their own.
  const update = (nextCourier: string, nextCode: string) => {
    if (!link || link === courierUrl(courier, code)) setLink(courierUrl(nextCourier, nextCode));
    setCourier(nextCourier);
    setCode(nextCode);
    setDone(false);
  };

  const run = async (kind: "save" | "ship" | "remove", action: () => Promise<void>) => {
    setBusy(kind);
    setError(null);
    setDone(false);
    try {
      await action();
      setDone(kind !== "remove");
    } catch (e: any) {
      setError(e.message || "Could not save tracking");
    } finally {
      setBusy(null);
    }
  };

  const save = () =>
    api(`/api/tracking/${order.id}`, {
      base: STORE_URL,
      method: "PUT",
      body: {
        courier: courier === OTHER ? otherName : courier,
        trackingNumber: code,
        trackingUrl: link,
        phones: orderPhones(order),
      },
    });

  const remove = () => {
    if (!window.confirm("Remove the tracking code? The customer will no longer see it.")) return;
    run("remove", async () => {
      await api(`/api/tracking/${order.id}`, { base: STORE_URL, method: "DELETE" });
      await refresh();
      setCourier("");
      setOtherName("");
      setCode("");
      setLink("");
    });
  };

  return (
    <form
      className="card p-5 print:hidden"
      onSubmit={(e) => {
        e.preventDefault();
        run("save", async () => {
          await save();
          await refresh();
        });
      }}
    >
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Tracking</h2>
      <p className="mb-4 mt-1 text-sm text-neutral-500">
        The customer sees this at {STORE_URL.replace("https://", "")}/track-order.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-neutral-700">
          Courier
          <select className="input mt-1" value={courier} onChange={(e) => update(e.target.value, code)}>
            <option value="">Select courier</option>
            {COURIERS.map((c) => <option key={c.name}>{c.name}</option>)}
            <option>{OTHER}</option>
          </select>
        </label>
        <label className="block text-sm font-medium text-neutral-700">
          Tracking code
          <input className="input mt-1" value={code} maxLength={60} autoComplete="off" onChange={(e) => update(courier, e.target.value)} />
        </label>
        {courier === OTHER && (
          <label className="block text-sm font-medium text-neutral-700 sm:col-span-2">
            Courier name
            <input className="input mt-1" value={otherName} maxLength={60} onChange={(e) => { setOtherName(e.target.value); setDone(false); }} />
          </label>
        )}
        <label className="block text-sm font-medium text-neutral-700 sm:col-span-2">
          Tracking link (optional)
          <span className="mt-1 flex gap-2">
            <input className="input" type="url" placeholder="https://" value={link} maxLength={500} onChange={(e) => { setLink(e.target.value); setDone(false); }} />
            {/^https?:\/\//.test(link) && (
              <a className="btn-secondary flex-none" href={link} target="_blank" rel="noreferrer">
                <ExternalLink className="h-4 w-4" /> Test
              </a>
            )}
          </span>
        </label>
      </div>

      {error && <div className="mt-4"><ErrorNote message={error} /></div>}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="submit" className={markShipped ? "btn-secondary" : "btn-primary"} disabled={!!busy || !code.trim()}>
          {busy === "save" && <Loader2 className="h-4 w-4 animate-spin" />} Save tracking
        </button>
        {markShipped && (
          <button
            type="button"
            className="btn-primary"
            disabled={!!busy || !code.trim()}
            onClick={() => run("ship", async () => {
              await save();
              await markShipped();
            })}
          >
            {busy === "ship" && <Loader2 className="h-4 w-4 animate-spin" />} Save and mark as shipped
          </button>
        )}
        {order.hasSavedTracking && (
          <button type="button" className="btn-ghost text-red-600" disabled={!!busy} onClick={remove}>
            {busy === "remove" && <Loader2 className="h-4 w-4 animate-spin" />} Remove
          </button>
        )}
        {done && (
          <span role="status" className="inline-flex items-center gap-1 text-sm font-medium text-emerald-700">
            <Check className="h-4 w-4" /> Saved
          </span>
        )}
      </div>
    </form>
  );
}
