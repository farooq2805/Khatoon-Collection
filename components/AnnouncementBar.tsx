"use client";

export default function AnnouncementBar() {
  const messages = [
    "PREMIUM ETHNIC WEAR — HANDCRAFTED WITH LOVE",
    "FAST SHIPPING ACROSS INDIA",
    "100% ORIGINAL DESIGNS — DIRECT FROM DESIGNERS",
    "WHATSAPP SUPPORT: +91 91368 68443",
    "TRUSTED BY 10,000+ HAPPY CUSTOMERS",
    "AUTHENTIC PAKISTANI SUITS & KAFTANS",
    "DISCOVER HANDCRAFTED ELEGANCE",
  ];

  const repeated = [...messages, ...messages];

  return (
    <div className="bg-[#1a1a1a] text-white overflow-hidden whitespace-nowrap">
      <div className="animate-marquee inline-flex items-center py-2">
        {repeated.map((msg, i) => (
          <span key={i} className="inline-flex items-center">
            <span className="mx-6 text-[10px] sm:text-[11px] tracking-[0.2em] font-light opacity-40">*</span>
            <span className="text-[10px] sm:text-[11px] tracking-[0.2em] font-light">{msg}</span>
          </span>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
