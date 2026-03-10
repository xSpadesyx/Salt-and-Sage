import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recipes",
  description: "Browse the full Salt & Sage recipe collection.",
};

export default function RecipesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
