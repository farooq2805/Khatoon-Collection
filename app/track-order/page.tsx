import type { Metadata } from "next";
import TrackOrderClient from "./TrackOrderClient";

export const metadata: Metadata = {
  title: "Track Your Order",
  description: "Check the status and courier tracking code of your Khatoon Collection order.",
};

export default async function TrackOrderPage({ searchParams }: { searchParams: Promise<{ order?: string | string[] }> }) {
  const { order } = await searchParams;
  return <TrackOrderClient initialOrder={typeof order === "string" ? order.slice(0, 20) : ""} />;
}
