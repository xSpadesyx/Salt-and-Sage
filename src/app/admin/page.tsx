"use client";

import { useMutation, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import Link from "next/link";

export default function AdminPage() {
  const recipes = useQuery(api.recipes.list);
  const removeRecipe = useMutation(api.recipes.remove);
  const toggleFeatured = useMutation(api.recipes.toggleFeatured);

  return (
    <div className="page-shell py-10">
      <div className="mb-6 flex justify-between"><h1 className="text-3xl font-bold">Admin</h1><Link href="/admin/new" className="text-sage">+ New Recipe</Link></div>
      <div className="space-y-2">
        {recipes?.map((r) => (
          <div key={r._id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-sage-muted bg-warm-white p-3">
            <Link href={`/recipes/${r._id}`} className="font-medium">{r.title}</Link>
            <div className="flex gap-3 text-sm">
              <button onClick={()=>toggleFeatured({id:r._id})} className="text-sage">{r.featured?"Unfeature":"Feature"}</button>
              <Link href={`/admin/edit/${r._id}`} className="text-sage">Edit</Link>
              <button onClick={()=>removeRecipe({id:r._id})} className="text-red-600">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
