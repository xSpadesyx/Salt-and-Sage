"use client";

import { useEffect, useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { SearchBar } from "@/components/SearchBar";
import { RecipeCard } from "@/components/RecipeCard";
import Link from "next/link";

const seasonalByMonth = [
  { items: ["citrus", "kale", "leeks", "cauliflower"], tags: ["winter", "comfort food"] },
  { items: ["broccoli", "carrots", "cabbage", "citrus"], tags: ["winter", "healthy"] },
  { items: ["asparagus", "peas", "radish", "mint"], tags: ["spring", "fresh"] },
  { items: ["artichokes", "spinach", "strawberries", "herbs"], tags: ["spring", "seasonal"] },
  { items: ["zucchini", "cherries", "snap peas", "basil"], tags: ["spring", "quick"] },
  { items: ["tomatoes", "corn", "peaches", "cucumbers"], tags: ["summer", "grill"] },
  { items: ["berries", "eggplant", "green beans", "stone fruit"], tags: ["summer", "light"] },
  { items: ["tomatoes", "peppers", "melon", "basil"], tags: ["summer", "30-min meals"] },
  { items: ["apples", "squash", "figs", "sage"], tags: ["fall", "baking"] },
  { items: ["pumpkin", "mushrooms", "pears", "thyme"], tags: ["fall", "cozy"] },
  { items: ["brussels sprouts", "sweet potato", "cranberry", "rosemary"], tags: ["fall", "roast"] },
  { items: ["citrus", "potatoes", "onions", "herbs"], tags: ["winter", "one-pot"] },
];

export default function Home() {
  const featuredRecipes = useQuery(api.recipes.featured);
  const recentRecipes = useQuery(api.recipes.recent, { limit: 8 });
  const [monthIndex, setMonthIndex] = useState(0);

  useEffect(() => setMonthIndex(new Date().getMonth()), []);
  const seasonal = seasonalByMonth[monthIndex];

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-sage-muted via-cream to-tan-light/35 py-16 sm:py-20">
        <div className="pointer-events-none absolute -left-10 top-8 h-40 w-40 rounded-full bg-sage-light/25 blur-2xl" />
        <div className="pointer-events-none absolute -right-10 top-6 h-44 w-44 rounded-full bg-tan/25 blur-2xl" />

        <div className="page-shell relative text-center">
          <img src="/logo.png" alt="Salt & Sage" className="mx-auto mb-6 h-16 w-16 rounded-full object-cover ring-4 ring-warm-white/70" />
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-charcoal">Salt & Sage</h1>
          <p className="mt-3 text-lg text-warm-gray max-w-xl mx-auto">Simple, seasonal recipes made with care.</p>
          <div className="mt-8 max-w-lg mx-auto"><SearchBar placeholder="Search for a recipe..." /></div>
        </div>
      </section>

      <section className="page-shell pt-6 sm:pt-8">
        <div className="rounded-2xl border border-sage-muted bg-warm-white px-4 py-3 sm:px-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-medium text-charcoal">In season now: <span className="text-warm-gray">{seasonal.items.join(", ")}</span></p>
            <div className="flex flex-wrap gap-2">
              {seasonal.tags.map((tag) => (
                <Link key={tag} href={`/recipes?tag=${encodeURIComponent(tag.toLowerCase())}`} className="rounded-full bg-sage-muted px-3 py-1 text-xs font-medium text-sage-dark hover:bg-sage-light hover:text-white transition-colors">{tag}</Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell section-pad-y">
        <div className="mb-6 flex items-center justify-between"><h2 className="text-2xl font-semibold text-charcoal">Featured</h2><Link href="/recipes" className="text-sm text-sage">View all →</Link></div>
        {featuredRecipes === undefined ? (
          <p className="text-sm text-warm-gray">Loading featured recipes...</p>
        ) : featuredRecipes.length === 0 ? (
          <p className="text-sm text-warm-gray">No featured recipes yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{featuredRecipes.slice(0, 6).map((r) => <RecipeCard key={r._id} recipe={r} />)}</div>
        )}
      </section>

      <section className="page-shell section-pad-y">
        <div className="mb-6 flex items-center justify-between"><h2 className="text-2xl font-semibold text-charcoal">Recently Added</h2><Link href="/recipes" className="text-sm text-sage">View all →</Link></div>
        {recentRecipes === undefined ? (
          <p className="text-sm text-warm-gray">Loading recent recipes...</p>
        ) : recentRecipes.length === 0 ? (
          <p className="text-sm text-warm-gray">No recipes added yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{recentRecipes.map((r) => <RecipeCard key={r._id} recipe={r} />)}</div>
        )}
      </section>

      <section className="page-shell pb-12 sm:pb-16">
        <div className="rounded-2xl border border-sage-muted bg-warm-white p-5 sm:p-6">
          <h3 className="text-xl font-semibold text-charcoal">Have a recipe to add?</h3>
          <p className="mt-1 text-sm text-warm-gray">Add it to the list in one click.</p>
          <Link
            href="/admin/new"
            className="mt-4 inline-flex rounded-lg bg-sage px-4 py-2 text-sm font-medium text-warm-white hover:opacity-90"
          >
            + Add Recipe
          </Link>
        </div>
      </section>
    </div>
  );
}
