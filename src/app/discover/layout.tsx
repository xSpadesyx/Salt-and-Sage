import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Discover",
  description: "Find recipes by ingredients, category, or get a surprise pick.",
};

export default function DiscoverLayout({ children }: { children: React.ReactNode }) {
  return children;
}
