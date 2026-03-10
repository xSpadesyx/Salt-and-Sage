"use client";
import { use } from "react";
import { useQuery } from "convex/react";
import { api } from "../../../../../convex/_generated/api";
import type { Id } from "../../../../../convex/_generated/dataModel";
import { RecipeForm } from "@/components/RecipeForm";

export default function EditRecipePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const recipe = useQuery(api.recipes.get, { id: id as Id<"recipes"> });
  if (recipe === undefined) return <div className="page-shell py-10">Loading...</div>;
  if (recipe === null) return <div className="page-shell py-10">Recipe not found</div>;
  return <div className="page-shell py-10"><h1 className="text-3xl font-bold mb-6">Edit Recipe</h1><RecipeForm initial={{...recipe, tips: recipe.tips ?? [""], alterations: recipe.alterations ?? [""]}} /></div>;
}
