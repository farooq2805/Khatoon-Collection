"use client";

import Link from "next/link";
import { FiChevronDown } from "react-icons/fi";
import { useCatalogMenu } from "./CatalogMenuProvider";

export default function DesktopMenu({ isTransparent = false }: { isTransparent?: boolean }) {
  const { menu } = useCatalogMenu();

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "New Arrivals", href: "/products?sort=newest" },
  ];

  const endLinks = [
    { label: "Best Sellers", href: "/products?sort=bestselling" },
    { label: "Clearance", href: "/products?sort=clearance" },
  ];

  const textClass = isTransparent
    ? "text-white/90 hover:text-white"
    : "text-black/70 hover:text-black";

  return (
    <nav className="hidden lg:flex items-center gap-0.5">
      {navLinks.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className={`relative px-3 py-2 text-[13px] font-medium tracking-[0.1em] uppercase transition-colors duration-200 ${textClass}`}
        >
          {l.label}
        </Link>
      ))}

      {/* Shop by Category dropdown */}
      <div className="relative group">
        <Link
          href="/products"
          className={`relative px-3 py-2 text-[13px] font-medium tracking-[0.1em] uppercase transition-colors duration-200 inline-flex items-center gap-1 ${textClass}`}
        >
          Shop by Category
          <FiChevronDown className="text-[11px] transition-transform group-hover:rotate-180" />
        </Link>

        <div className="absolute left-0 top-full h-3 w-full" />

        <div className="absolute left-1/2 top-[calc(100%+8px)] z-50 hidden -translate-x-1/2 group-hover:block w-[280px] bg-white shadow-2xl rounded-lg overflow-hidden border border-black/5">
          <div className="py-2">
            {menu.map((cat) => {
              const hasChildren = !!cat.children?.length;
              return (
                <div key={cat.label}>
                  <Link
                    href={cat.href || "/products"}
                    className="flex items-center justify-between px-5 py-3 text-[13px] text-black/80 hover:bg-[#f57bb4]/5 hover:text-[#f57bb4] capitalize font-medium transition-colors"
                  >
                    {cat.label}
                    {hasChildren && <FiChevronDown className="text-[10px] -rotate-90" />}
                  </Link>
                  {hasChildren && (
                    <div className="border-t border-black/5">
                      {cat.children!.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          className="block px-8 py-2.5 text-[12px] text-black/50 hover:text-[#f57bb4] hover:bg-[#f57bb4]/5 capitalize transition-colors"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {endLinks.map((l) => (
        <Link
          key={l.label}
          href={l.href}
          className={`relative px-3 py-2 text-[13px] font-medium tracking-[0.1em] uppercase transition-colors duration-200 ${textClass}`}
        >
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
