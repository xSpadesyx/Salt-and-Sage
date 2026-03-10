"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";

type RecipeData = {
  _id?: Id<"recipes">;
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  tips: string[];
  alterations: string[];
  prepTime: number;
  cookTime: number;
  servings: number;
  difficulty: "easy" | "medium" | "hard";
  tags: string[];
  featured: boolean;
};

const empty: RecipeData = {
  title: "",
  description: "",
  ingredients: [""],
  instructions: [""],
  tips: [""],
  alterations: [""],
  prepTime: 0,
  cookTime: 0,
  servings: 4,
  difficulty: "easy",
  tags: [],
  featured: false,
};

export function RecipeForm({ initial }: { initial?: RecipeData }) {
  const router = useRouter();
  const createRecipe = useMutation(api.recipes.create);
  const updateRecipe = useMutation(api.recipes.update);
  const [recipe, setRecipe] = useState<RecipeData>(initial ?? empty);
  const [tagInput, setTagInput] = useState("");
  const [saving, setSaving] = useState(false);

  const updateList = (field: "ingredients"|"instructions"|"tips"|"alterations", i:number, v:string)=>setRecipe(p=>({...p,[field]:p[field].map((x,idx)=>idx===i?v:x)}));
  const addList = (field: "ingredients"|"instructions"|"tips"|"alterations")=>setRecipe(p=>({...p,[field]:[...p[field],""]}));
  const removeList=(field: "ingredients"|"instructions"|"tips"|"alterations",i:number)=>setRecipe(p=>({...p,[field]:p[field].filter((_,idx)=>idx!==i)}));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const payload = {
      title: recipe.title.trim(),
      description: recipe.description.trim(),
      ingredients: recipe.ingredients.filter(Boolean),
      instructions: recipe.instructions.filter(Boolean),
      tips: recipe.tips.filter(Boolean),
      alterations: recipe.alterations.filter(Boolean),
      prepTime: recipe.prepTime,
      cookTime: recipe.cookTime,
      servings: recipe.servings,
      difficulty: recipe.difficulty,
      tags: recipe.tags,
      featured: recipe.featured,
    };
    if (recipe._id) await updateRecipe({ id: recipe._id, ...payload }); else await createRecipe(payload);
    router.push("/admin");
  }

  const input = "w-full rounded-lg border border-sage-muted bg-warm-white px-3 py-2 text-sm";
  return <form onSubmit={onSubmit} className="space-y-6">
    <div><label className="text-sm">Title</label><input className={input} value={recipe.title} onChange={e=>setRecipe(p=>({...p,title:e.target.value}))} required /></div>
    <div><label className="text-sm">Description</label><textarea className={input} rows={3} value={recipe.description} onChange={e=>setRecipe(p=>({...p,description:e.target.value}))} /></div>

    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      <input className={input} type="number" value={recipe.prepTime} onChange={e=>setRecipe(p=>({...p,prepTime:Number(e.target.value)||0}))} placeholder="Prep"/>
      <input className={input} type="number" value={recipe.cookTime} onChange={e=>setRecipe(p=>({...p,cookTime:Number(e.target.value)||0}))} placeholder="Cook"/>
      <input className={input} type="number" value={recipe.servings} onChange={e=>setRecipe(p=>({...p,servings:Number(e.target.value)||1}))} placeholder="Servings"/>
      <select className={input} value={recipe.difficulty} onChange={e=>setRecipe(p=>({...p,difficulty:e.target.value as RecipeData["difficulty"]}))}><option value="easy">easy</option><option value="medium">medium</option><option value="hard">hard</option></select>
    </div>

    {(["ingredients","instructions","tips","alterations"] as const).map((field)=><div key={field}><p className="text-sm font-medium capitalize mb-2">{field}</p><div className="space-y-2">{recipe[field].map((v,i)=><div key={i} className="flex gap-2"><input className={input} value={v} onChange={e=>updateList(field,i,e.target.value)} /><button type="button" className="px-2" onClick={()=>removeList(field,i)}>&times;</button></div>)}</div><button type="button" className="mt-2 text-sm text-sage" onClick={()=>addList(field)}>+ Add {field.slice(0,-1)}</button></div>)}

    <div>
      <p className="text-sm mb-2">Tags</p>
      <div className="flex gap-2"><input className={input} value={tagInput} onChange={e=>setTagInput(e.target.value)} onKeyDown={e=>{ if(e.key==='Enter'){e.preventDefault(); const t=tagInput.trim().toLowerCase(); if(t&&!recipe.tags.includes(t)) setRecipe(p=>({...p,tags:[...p.tags,t]})); setTagInput(""); }}} placeholder="type tag + enter" /></div>
      <div className="mt-2 flex flex-wrap gap-2">{recipe.tags.map(t=><span key={t} className="text-xs rounded-full bg-sage-muted px-2 py-1">{t} <button type="button" onClick={()=>setRecipe(p=>({...p,tags:p.tags.filter(x=>x!==t)}))}>×</button></span>)}</div>
    </div>

    <label className="flex items-center gap-2"><input type="checkbox" checked={recipe.featured} onChange={e=>setRecipe(p=>({...p,featured:e.target.checked}))}/> Featured</label>

    <button disabled={saving} className="rounded-lg bg-sage px-4 py-2 text-warm-white">{saving?"Saving...":(recipe._id?"Update":"Create")}</button>
  </form>;
}
