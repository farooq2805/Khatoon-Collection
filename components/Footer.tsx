import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#1a1a2e] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

          {/* Brand + About */}
          <div className="col-span-1 sm:col-span-2 md:col-span-1">
            <div className="mb-5">
              <Link href="/">
                <img
                  src="/logo_white.svg?v=2"
                  alt="Khatoon Collection"
                  className="h-[120px] w-auto object-contain"
                  loading="lazy"
                />
              </Link>
            </div>

            <p className="text-white/70 mb-6 max-w-md text-sm leading-relaxed">
              Premium women&apos;s ethnic wear — Pakistani suits, Kurti sets, Kaftans &amp; more. Crafted with love, delivered with care to your doorstep across India.
            </p>

            <div className="flex space-x-3">
              <a
                href="https://www.instagram.com/khatooncollection25/?hl=en"
                className="w-9 h-9 flex items-center justify-center bg-white/10 rounded-full transition-all duration-300 hover:bg-[#E1306C]"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Khatoon Collection on Instagram"
              >
                <i className="ri-instagram-line text-white text-lg"></i>
              </a>
              <a
                href="https://in.pinterest.com/khatooncollection"
                className="w-9 h-9 flex items-center justify-center bg-white/10 rounded-full transition-all duration-300 hover:bg-[#E60023]"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Khatoon Collection on Pinterest"
              >
                <i className="ri-pinterest-line text-white text-lg"></i>
              </a>
              <a
                href="https://wa.me/919136868443"
                className="w-9 h-9 flex items-center justify-center bg-white/10 rounded-full transition-all duration-300 hover:bg-[#25D366]"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
              >
                <i className="ri-whatsapp-line text-white text-lg"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">
              Quick Links
            </h3>
            <div className="w-8 h-0.5 bg-[#f57bb4] mb-4" />
            <ul className="space-y-2.5">
              <li>
                <Link href="/about" className="text-white/70 hover:text-[#f57bb4] transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-white/70 hover:text-[#f57bb4] transition-colors text-sm">
                  Shop All
                </Link>
              </li>
              <li>
                <Link href="/products?sort=newest" className="text-white/70 hover:text-[#f57bb4] transition-colors text-sm">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="/products?sort=clearance" className="text-white/70 hover:text-[#f57bb4] transition-colors text-sm">
                  Clearance Sale
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="text-[#f57bb4] hover:text-white transition-colors text-sm font-semibold">
                  Track My Order
                </Link>
              </li>
              <li>
                <Link href="/account" className="text-white/70 hover:text-[#f57bb4] transition-colors text-sm">
                  My Account
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/70 hover:text-[#f57bb4] transition-colors text-sm">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">
              Policies
            </h3>
            <div className="w-8 h-0.5 bg-[#f57bb4] mb-4" />
            <ul className="space-y-2.5">
              <li>
                <Link href="/shipping-policy" className="text-white/70 hover:text-[#f57bb4] transition-colors text-sm">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/return-policy" className="text-white/70 hover:text-[#f57bb4] transition-colors text-sm">
                  Exchange &amp; Return
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-white/70 hover:text-[#f57bb4] transition-colors text-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="text-white/70 hover:text-[#f57bb4] transition-colors text-sm">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">
              Get in Touch
            </h3>
            <div className="w-8 h-0.5 bg-[#f57bb4] mb-4" />
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <i className="ri-phone-line text-[#f57bb4] mt-0.5"></i>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Call / WhatsApp</p>
                  <a href="tel:+919136868443" className="text-white hover:text-[#f57bb4] transition-colors text-sm">
                    +91 91368 68443
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <i className="ri-map-pin-line text-[#f57bb4] mt-0.5"></i>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Branch 1</p>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Shop No. 4, Bldg 19, Yogi Vaishali,<br />
                    Jogeshwari (W), Mumbai 400102
                  </p>
                  <a
                    href="https://maps.app.goo.gl/ZtYg2vXTmpFuPQRB8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#f57bb4] hover:text-white text-xs font-semibold transition-colors"
                  >
                    Get Directions →
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <i className="ri-map-pin-line text-[#f57bb4] mt-0.5"></i>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Branch 2</p>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Rabia Shopping Hub, Vaishali Nagar,<br />
                    Jogeshwari (W), Mumbai 400102
                  </p>
                  <a
                    href="https://maps.google.com/?q=Rabia+Shopping+Hub,Vaishali+Nagar+Market,Jogeshwari+West,Mumbai+400102"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#f57bb4] hover:text-white text-xs font-semibold transition-colors"
                  >
                    Get Directions →
                  </a>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-white/40 text-xs text-center">
            &copy; {new Date().getFullYear()} Khatoon Collection. All rights reserved.
          </p>
          <div className="flex items-center gap-3 text-white/40 text-xs">
            <span>Secure Payments via</span>
            <span className="font-semibold text-white/60">Razorpay</span>
            <span>|</span>
            <span>UPI</span>
            <span>|</span>
            <span>Cards</span>
            <span>|</span>
            <span>Net Banking</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
