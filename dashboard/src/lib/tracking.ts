// Couriers offered when entering a tracking code. `url` builds the link the
// customer opens; couriers without a per-parcel link get their tracking page.
const enc = encodeURIComponent;
export const COURIERS: { name: string; url: (code: string) => string }[] = [
  { name: "Delhivery", url: (c) => `https://www.delhivery.com/track-v2/package/${enc(c)}` },
  { name: "DTDC", url: () => "https://www.dtdc.in/tracking" },
  { name: "Blue Dart", url: (c) => `https://www.bluedart.com/trackdartresult?trackFor=0&trackNo=${enc(c)}` },
  { name: "India Post", url: () => "https://www.indiapost.gov.in/" },
  { name: "Ekart", url: (c) => `https://ekartlogistics.com/shipmenttrack/${enc(c)}` },
  { name: "XpressBees", url: (c) => `https://www.xpressbees.com/shipment/tracking?awbNo=${enc(c)}` },
  { name: "Shadowfax", url: () => "https://tracker.shadowfax.in/" },
];

export const courierUrl = (courier: string, code: string) =>
  (code.trim() && COURIERS.find((c) => c.name === courier)?.url(code.trim())) || "";
