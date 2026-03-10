"use client";

import { useRouter, useSearchParams } from "next/navigation";

export function TagChip({ tag, active = false }: { tag: string; active?: boolean }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  return (
    <button
      type="button"
      onClick={() => {
        const params = new URLSearchParams(searchParams.toString());
        if (active) params.delete("tag"); else params.set("tag", tag);
        router.push(`/recipes${params.toString() ? `?${params}` : ""}`);
      }}
      className={`rounded-full px-3 py-1.5 text-xs font-medium ${active ? "bg-sage-dark text-warm-white" : "bg-sage-muted text-sage-dark"}`}
    >
      {tag}
    </button>
  );
}
