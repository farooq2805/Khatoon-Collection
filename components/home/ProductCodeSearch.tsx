"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiSearch } from "react-icons/fi";

export default function ProductCodeSearch() {
  const router = useRouter();
  const [code, setCode] = useState("");

  const handleSearch = () => {
    const q = code.trim();
    if (!q) return;
    router.push(`/products?q=${encodeURIComponent(q)}`);
  };

  return (
    <section className="w-full bg-[#fdf8f5] py-5 md:py-6">
      <div className="mx-auto max-w-[600px] px-4">
        <div className="relative flex items-center bg-white rounded-full border border-gray-200 shadow-sm overflow-hidden">
          <span className="pl-4 pr-2 text-gray-400 text-lg font-mono">#</span>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Enter Product Code (e.g. KC-1024)"
            className="flex-1 h-12 bg-transparent text-sm text-gray-800 placeholder-gray-400 outline-none"
          />
          <button
            onClick={handleSearch}
            className="flex items-center gap-1.5 bg-[#f57bb4] hover:bg-[#e0609a] text-white text-xs font-bold tracking-wider uppercase px-5 h-10 rounded-full mr-1 transition-colors"
          >
            <FiSearch className="text-sm" />
            Search
          </button>
        </div>
      </div>
    </section>
  );
}
