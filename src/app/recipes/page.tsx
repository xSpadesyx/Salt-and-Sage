"use client";

import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { RecipeCard } from "@/components/RecipeCard";
import { SearchBar } from "@/components/SearchBar";
import { TagChip } from "@/components/TagChip";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";

function RecipesContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const activeTag = searchParams.get("tag") ?? undefined;
  const searchResults = useQuery(api.recipes.search, { query: q, tag: activeTag });
  const allTags = useQuery(api.recipes.allTags);

  return <div className="page-shell py-10"><h1 className="text-3xl font-bold text-charcoal mb-3">Recipes</h1><div className="mb-7 max-w-lg"><SearchBar placeholder="Search by name..." /></div>{allTags && <div className="mb-9 flex flex-wrap gap-2">{allTags.map((t)=><TagChip key={t} tag={t} active={t===activeTag}/>)}{activeTag && <Link href="/recipes" className="rounded-full px-3 py-1.5 text-xs font-medium bg-sage-muted text-sage-dark">Clear filter</Link>}</div>}<div className="mb-8 rounded-2xl border border-sage-muted bg-warm-white p-4 sm:p-5"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="text-lg font-semibold text-charcoal">Want to add your own recipe?</h2><p className="text-sm text-warm-gray">Add it to the recipe list from here.</p></div><Link href="/admin/new" className="inline-flex rounded-lg bg-sage px-4 py-2 text-sm font-medium text-warm-white hover:opacity-90">+ Add Recipe</Link></div></div>{searchResults===undefined ? <p>Loading...</p> : searchResults.length===0 ? <div className="py-20 text-center"><p>No recipes found</p><Link href="/recipes" className="text-sage">Clear filters</Link></div> : <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{searchResults.map((r)=><RecipeCard key={r._id} recipe={r} />)}</div>}</div>;
}

export default function RecipesPage(){ return <Suspense fallback={<div className="py-20 text-center">Loading...</div>}><RecipesContent /></Suspense>; }
