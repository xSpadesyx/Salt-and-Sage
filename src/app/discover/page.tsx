"use client";

import { useMemo, useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import Link from "next/link";
import { useRouter } from "next/navigation";

const MEAL_TYPES = ["appetizer", "snack", "breakfast", "lunch", "dinner", "dessert"];
const CUISINES = ["american", "italian", "czech", "mexican", "asian", "mediterranean"];

const STOP_WORDS = new Set([
  "cup", "cups", "tbsp", "tsp", "teaspoon", "teaspoons", "tablespoon", "tablespoons", "oz", "ounce", "ounces", "lb", "lbs", "pound", "pounds", "clove", "cloves", "can", "cans", "fresh", "large", "small", "medium", "to", "taste",
]);

function normalizeWord(word: string) {
  const clean = word.toLowerCase().replace(/[^a-z]/g, "").trim();
  if (!clean || STOP_WORDS.has(clean) || clean.length < 3) return "";
  if (clean.endsWith("es")) return clean.slice(0, -2);
  if (clean.endsWith("s")) return clean.slice(0, -1);
  return clean;
}

function tokenizeIngredientLines(lines: string[]) {
  const tokens = new Set<string>();
  for (const line of lines) {
    line.split(/\s+/).forEach((w) => {
      const n = normalizeWord(w);
      if (n) tokens.add(n);
    });
  }
  return tokens;
}

export default function DiscoverPage() {
  const router = useRouter();
  const recipes = useQuery(api.recipes.list);
  const [ingredientInput, setIngredientInput] = useState("");
  const [selectedMealType, setSelectedMealType] = useState<string | null>(null);
  const [selectedCuisine, setSelectedCuisine] = useState<string | null>(null);

  const requestedIngredients = useMemo(() => {
    return ingredientInput
      .split(",")
      .map((s) => normalizeWord(s))
      .filter(Boolean);
  }, [ingredientInput]);

  const ingredientMatches = useMemo(() => {
    if (!recipes || requestedIngredients.length === 0) return [];
    const requested = new Set(requestedIngredients);

    return recipes
      .map((recipe) => {
        const recipeTokens = tokenizeIngredientLines(recipe.ingredients);
        const matched = [...requested].filter((item) => recipeTokens.has(item));
        const missing = [...requested].filter((item) => !recipeTokens.has(item));
        const score = matched.length / requested.size;

        return { recipe, matched, missing, score };
      })
      .filter((row) => row.matched.length > 0)
      .sort((a, b) => b.score - a.score);
  }, [recipes, requestedIngredients]);

  const categoryMatches = useMemo(() => {
    if (!recipes) return [];
    if (!selectedMealType && !selectedCuisine) return recipes;

    return recipes.filter((recipe) => {
      const tags = recipe.tags.map((t) => t.toLowerCase());
      const mealOk = selectedMealType ? tags.includes(selectedMealType) : true;
      const cuisineOk = selectedCuisine ? tags.includes(selectedCuisine) : true;
      return mealOk && cuisineOk;
    });
  }, [recipes, selectedMealType, selectedCuisine]);

  function handleSurprise() {
    if (!recipes || recipes.length === 0) return;
    const random = recipes[Math.floor(Math.random() * recipes.length)];
    router.push(`/recipes/${random._id}`);
  }

  return (
    <div className="page-shell py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-charcoal">Discover</h1>
        <p className="mt-1 text-warm-gray">Find the next recipe by ingredients, meal type, or pure luck.</p>
      </div>

      <div className="space-y-8">
        <section className="rounded-2xl border border-sage-muted bg-warm-white p-5">
          <h2 className="text-xl font-semibold text-charcoal">Cook with what you have</h2>
          <p className="mt-1 text-sm text-warm-gray">Enter ingredients separated by commas (example: eggs, garlic, basil).</p>
          <input
            type="text"
            value={ingredientInput}
            onChange={(e) => setIngredientInput(e.target.value)}
            placeholder="e.g. chicken, lemon, garlic"
            className="mt-4 w-full rounded-xl border border-sage-muted bg-cream px-3 py-2.5 text-sm text-charcoal"
          />

          {ingredientInput.trim() && (
            <div className="mt-4 space-y-3">
              {ingredientMatches.length === 0 ? (
                <p className="text-sm text-warm-gray">No close matches yet. Try broader ingredients.</p>
              ) : (
                ingredientMatches.slice(0, 6).map(({ recipe, score, matched, missing }) => (
                  <div key={recipe._id} className="rounded-xl border border-sage-muted p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Link href={`/recipes/${recipe._id}`} className="font-medium text-charcoal hover:text-sage">
                        {recipe.title}
                      </Link>
                      <span className="rounded-full bg-sage-muted px-2 py-0.5 text-xs text-sage-dark">
                        {Math.round(score * 100)}% match
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-warm-gray">Matched: {matched.join(", ") || "None"}</p>
                    {missing.length > 0 && (
                      <p className="mt-1 text-xs text-warm-gray">Missing: {missing.join(", ")}</p>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-sage-muted bg-warm-white p-5">
          <h2 className="text-xl font-semibold text-charcoal">Browse by meal type</h2>
          <p className="mt-1 text-sm text-warm-gray">Filter recipes by type and cuisine tags.</p>

          <div className="mt-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-warm-gray">Meal type</p>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setSelectedMealType(null)} className={`rounded-full px-3 py-1 text-xs ${selectedMealType === null ? "bg-sage-dark text-warm-white" : "bg-sage-muted text-sage-dark"}`}>All</button>
              {MEAL_TYPES.map((type) => (
                <button key={type} onClick={() => setSelectedMealType(type)} className={`rounded-full px-3 py-1 text-xs capitalize ${selectedMealType === type ? "bg-sage-dark text-warm-white" : "bg-sage-muted text-sage-dark"}`}>
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-warm-gray">Cuisine</p>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setSelectedCuisine(null)} className={`rounded-full px-3 py-1 text-xs ${selectedCuisine === null ? "bg-sage-dark text-warm-white" : "bg-sage-muted text-sage-dark"}`}>All</button>
              {CUISINES.map((type) => (
                <button key={type} onClick={() => setSelectedCuisine(type)} className={`rounded-full px-3 py-1 text-xs capitalize ${selectedCuisine === type ? "bg-sage-dark text-warm-white" : "bg-sage-muted text-sage-dark"}`}>
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categoryMatches.slice(0, 9).map((recipe) => (
              <Link key={recipe._id} href={`/recipes/${recipe._id}`} className="rounded-xl border border-sage-muted px-3 py-2 text-sm text-charcoal hover:border-sage hover:text-sage">
                {recipe.title}
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-sage-muted bg-warm-white p-5">
          <h2 className="text-xl font-semibold text-charcoal">Surprise me</h2>
          <p className="mt-1 text-sm text-warm-gray">Let Salt & Sage pick something random for you.</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              onClick={handleSurprise}
              className="rounded-xl bg-sage px-4 py-2 text-sm font-medium text-warm-white hover:bg-sage-dark"
            >
              Pick a recipe
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
