import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recipe",
  description: "Recipe details on Salt & Sage.",
};

export default function RecipeDetailLayout({ children }: { children: React.ReactNode }) {
  return children;
}
