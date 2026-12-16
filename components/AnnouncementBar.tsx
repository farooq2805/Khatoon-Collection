"use client";

export default function AnnouncementBar() {
  const messages = [
    "✨ Premium Ethnic Wear — Handcrafted with Love",
    "🚚 Fast Shipping Across India",
    "💎 100% Original Designs — Direct from Designers",
    "🔄 Easy Size Exchange Available",
    "📞 WhatsApp Support: +91 91368 68443",
    "⭐ Trusted by 10,000+ Happy Customers",
  ];

  const repeated = [...messages, ...messages];

  return (
    <div className="bg-[#1a1a1a] text-white overflow-hidden whitespace-nowrap">
      <div className="animate-marquee inline-flex items-center py-2">
        {repeated.map((msg, i) => (
          <span
            key={i}
            className="mx-8 text-[11px] sm:text-[12px] tracking-wider font-medium uppercase"
          >
            {msg}
          </span>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
