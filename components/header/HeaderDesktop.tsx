"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiSearch, FiShoppingCart, FiUser, FiX } from "react-icons/fi";
import { useRouter, usePathname } from "next/navigation";
import DesktopMenu from "./DesktopMenu";
import AnnouncementBar from "@/components/AnnouncementBar";
import { useCart } from "@/context/CartContext";

export default function HeaderDesktop() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const isHome = pathname === "/";

  const { cartCount } = useCart();
  const [q, setQ] = useState("");

  const [token, setToken] = useState<string | null>(null);
  const [lsUsername, setLsUsername] = useState<string | null>(null);

  const syncAuth = () => {
    if (typeof window === "undefined") return;
    const t = localStorage.getItem("token");
    const u = localStorage.getItem("username");
    setToken(t);
    setLsUsername(u && u.trim() ? u : null);
  };

  useEffect(() => {
    syncAuth();
    const onAuthChanged = () => syncAuth();
    const onStorage = (e: StorageEvent) => {
      if (e.key === "token" || e.key === "username") syncAuth();
    };
    const onFocus = () => syncAuth();
    window.addEventListener("auth-changed", onAuthChanged as EventListener);
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", onFocus);
    return () => {
      window.removeEventListener("auth-changed", onAuthChanged as EventListener);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", onFocus);
    };
  }, []);

  useEffect(() => { syncAuth(); }, [pathname]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    window.dispatchEvent(new Event("auth-changed"));
    router.push("/");
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goProducts = (text?: string) => {
    const query = (text ?? q).trim();
    router.push(query ? `/products?q=${encodeURIComponent(query)}` : "/products");
    setSearchOpen(false);
    setQ("");
  };

  const [hydrated, setHydrated] = useState(false);
  useEffect(() => { setHydrated(true); }, []);

  const isTransparent = isHome && !scrolled;

  return (
    <header
      className={`hidden lg:block w-full sticky top-0 z-50 transition-all duration-300 ${
        isTransparent ? "" : "bg-white shadow-md"
      }`}
      style={isTransparent ? { background: "transparent" } : undefined}
    >
      <AnnouncementBar />

      <div className={`transition-all duration-300 ${isTransparent ? "" : "border-b border-black/5"}`}>
        <div className="mx-auto max-w-[1440px] px-8">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo (left) */}
            <div className="flex-shrink-0 w-[200px]">
              <Link href="/" className="inline-flex items-center">
                <img
                  src="/logo.svg?v=2"
                  alt="Khatoon Collection"
                  className={`h-[55px] w-auto object-contain transition-all duration-300 ${
                    isTransparent ? "brightness-0 invert" : ""
                  }`}
                  draggable={false}
                  loading="eager"
                />
              </Link>
            </div>

            {/* Nav (center) */}
            <DesktopMenu isTransparent={isTransparent} />

            {/* Icons (right) */}
            <div className={`flex-shrink-0 w-[200px] flex justify-end items-center gap-5 transition-colors duration-300 ${
              isTransparent ? "text-white" : "text-black"
            }`}>
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="hover:opacity-70 transition-opacity"
                aria-label="Search"
              >
                <FiSearch className="text-[20px]" />
              </button>

              {!token ? (
                <Link
                  href={`/login?next=${encodeURIComponent(pathname || "/")}`}
                  className="hover:opacity-70 transition-opacity"
                  aria-label="Login"
                >
                  <FiUser className="text-[20px]" />
                </Link>
              ) : (
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => router.push("/account")}
                    className="hover:opacity-70 transition-opacity"
                    aria-label="My Account"
                  >
                    <FiUser className="text-[20px]" />
                  </button>
                  <button
                    onClick={logout}
                    className={`text-[11px] tracking-wider uppercase hover:opacity-70 transition-opacity ${
                      isTransparent ? "text-white/80" : "text-black/60"
                    }`}
                  >
                    Logout
                  </button>
                </div>
              )}

              <Link
                href="/cart"
                className="relative hover:opacity-70 transition-opacity"
                aria-label="Cart"
              >
                <FiShoppingCart className="text-[20px]" />
                {hydrated && cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#f57bb4] text-white text-[10px] font-bold rounded-full w-[18px] h-[18px] flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Search overlay */}
      {searchOpen && (
        <div className={`transition-all duration-300 ${
          isTransparent
            ? "bg-black/30 backdrop-blur-md border-t border-white/10"
            : "bg-white border-t border-gray-100"
        }`}>
          <div className="mx-auto max-w-[600px] px-6 py-4">
            <div className="relative">
              <FiSearch className={`absolute left-4 top-1/2 -translate-y-1/2 ${
                isTransparent ? "text-white/50" : "text-black/40"
              }`} />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") { e.preventDefault(); goProducts(); }
                }}
                placeholder="Search products..."
                className={`w-full h-12 rounded-full pl-11 pr-11 text-[14px] outline-none transition-all ${
                  isTransparent
                    ? "bg-white/10 text-white placeholder:text-white/40 border border-white/20 focus:border-white/40"
                    : "bg-gray-50 text-black placeholder:text-black/40 border border-gray-200 focus:border-gray-400"
                }`}
                autoFocus
              />
              <button
                onClick={() => { setSearchOpen(false); setQ(""); }}
                className={`absolute right-4 top-1/2 -translate-y-1/2 ${
                  isTransparent ? "text-white/50 hover:text-white" : "text-black/40 hover:text-black"
                }`}
              >
                <FiX className="text-[18px]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
