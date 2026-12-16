"use client";

import { useState } from "react";

export default function WhatsAppVIP() {
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length < 10) return;

    const msg = encodeURIComponent(
      `Hi! I'd like to join the Khatoon Collection VIP Broadcast for exclusive deals and new arrivals. My number: ${cleaned}`
    );
    window.open(`https://wa.me/919136868443?text=${msg}`, "_blank");
    setSubmitted(true);
  };

  return (
    <section className="w-full bg-[#25D366] py-12 md:py-16">
      <div className="mx-auto max-w-[800px] px-4 text-center">
        <div className="mb-6">
          <svg className="w-12 h-12 mx-auto text-white mb-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          <h2 className="font-serif text-[24px] sm:text-[32px] text-white tracking-[0.06em]">
            Join Our VIP WhatsApp Broadcast
          </h2>
          <p className="mt-2 text-white/90 text-sm max-w-md mx-auto">
            Be the first to know about new arrivals, exclusive deals, and limited-time offers.
            Direct to your WhatsApp!
          </p>
        </div>

        {submitted ? (
          <div className="bg-white/20 rounded-2xl p-6 max-w-md mx-auto backdrop-blur-sm">
            <div className="text-white text-lg font-semibold mb-2">Thank You!</div>
            <p className="text-white/90 text-sm">
              Please complete the message on WhatsApp to join our VIP broadcast list.
              You&apos;ll receive exclusive updates directly!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your WhatsApp number"
              className="flex-1 px-4 py-3 rounded-full text-gray-900 text-sm outline-none focus:ring-2 focus:ring-white/40"
              maxLength={12}
            />
            <button
              type="submit"
              className="bg-black text-white px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors whitespace-nowrap"
            >
              Join VIP
            </button>
          </form>
        )}

        <div className="mt-6 flex flex-wrap justify-center gap-6 text-white/80 text-[11px] uppercase tracking-wider">
          <span>✓ New Arrivals Alerts</span>
          <span>✓ Exclusive Discounts</span>
          <span>✓ Style Tips</span>
          <span>✓ Flash Sales</span>
        </div>
      </div>
    </section>
  );
}
