import Link from "next/link";
import type { Id } from "../../convex/_generated/dataModel";

export function RecipeCard({ recipe }: { recipe: { _id: Id<"recipes">; title: string; description: string; prepTime: number; cookTime: number; difficulty: "easy"|"medium"|"hard"; tags: string[]; imageUrl: string|null; featured: boolean; } }) {
  return (
    <Link href={`/recipes/${recipe._id}`} className="group block overflow-hidden rounded-2xl border border-sage-muted bg-warm-white shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all">
      <div className="aspect-[4/3] bg-cream-dark">{recipe.imageUrl ? <img src={recipe.imageUrl} alt={recipe.title} className="h-full w-full object-cover"/> : null}</div>
      <div className="flex min-h-44 flex-col p-4">
        <h3 className="line-clamp-2 text-base font-semibold text-charcoal">{recipe.title}</h3>
        <p className="mt-1 text-sm text-warm-gray line-clamp-2">{recipe.description}</p>
      </div>
    </Link>
  );
}
