"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/recipes", label: "Recipes" },
  { href: "/discover", label: "Discover" },
];

export function Header() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("salt-and-sage-theme") as "light" | "dark" | null;
    const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const next = saved ?? preferred;
    setTheme(next);
    setMounted(true);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <header className="border-b border-sage-muted bg-warm-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="page-shell">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center group" aria-label="Salt & Sage home">
            <img src="/logo.png" alt="Salt & Sage" className="h-9 w-9 rounded-full object-cover" />
          </Link>
          <div className="flex items-center gap-2">
            <nav className="flex items-center gap-1">
              {navLinks.map((link) => {
                const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <Link key={link.href} href={link.href} className={`rounded-lg px-3 py-2.5 text-sm font-medium ${active ? "bg-sage-muted text-sage-dark" : "text-warm-gray hover:text-charcoal hover:bg-cream-dark"}`}>
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <button
              type="button"
              onClick={() => {
                const next = theme === "dark" ? "light" : "dark";
                localStorage.setItem("salt-and-sage-theme", next);
                setTheme(next);
              }}
              className="rounded-lg border border-sage-muted px-3 py-2 text-xs font-medium text-warm-gray"
            >
              {mounted ? (theme === "dark" ? "☀️ Light" : "🌙 Dark") : "Theme"}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
