"use client";
import { useQuery } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import type { Id } from "../../../../convex/_generated/dataModel";
import Link from "next/link";
import { use } from "react";

export default function RecipeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const recipe = useQuery(api.recipes.get, { id: id as Id<"recipes"> });
  if (recipe === undefined) return <div className="page-shell py-20">Loading...</div>;
  if (recipe === null) return <div className="page-shell py-20">Recipe not found</div>;
  return <article className="page-shell py-10"><div className="mb-6 flex items-center justify-between"><Link href="/recipes" className="text-sage">← All recipes</Link><Link href={`/admin/edit/${recipe._id}`} className="text-sage">Edit recipe</Link></div><h1 className="text-3xl font-bold text-charcoal">{recipe.title}</h1><p className="mt-2 text-warm-gray">{recipe.description}</p><div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]"><aside><h2 className="font-semibold mb-3">Ingredients</h2><ul className="space-y-2">{recipe.ingredients.map((i,n)=><li key={n}>{i}</li>)}</ul></aside><div><h2 className="font-semibold mb-3">Instructions</h2><ol className="space-y-3">{recipe.instructions.map((s,n)=><li key={n}>{n+1}. {s}</li>)}</ol></div></div>{(recipe.tips?.length||recipe.alterations?.length)?<div className="mt-12 grid gap-6">{recipe.tips?.length?<section><h2 className="font-semibold mb-2">Tips</h2><ul className="space-y-1">{recipe.tips.map((t,n)=><li key={n}>{t}</li>)}</ul></section>:null}{recipe.alterations?.length?<section><h2 className="font-semibold mb-2">Alterations</h2><ul className="space-y-1">{recipe.alterations.map((t,n)=><li key={n}>{t}</li>)}</ul></section>:null}</div>:null}</article>;
}
