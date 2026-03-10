"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export function SearchBar({ placeholder = "Search recipes..." }: { placeholder?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams.get("q") ?? "");

  return (
    <form onSubmit={(e) => { e.preventDefault(); const t = value.trim(); router.push(t ? `/recipes?q=${encodeURIComponent(t)}` : "/recipes"); }}>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-sage/35 bg-gradient-to-r from-warm-white to-cream-dark/70 py-3.5 pl-4 pr-4 text-sm text-charcoal placeholder:text-warm-gray/70 shadow-sm"
      />
    </form>
  );
}
