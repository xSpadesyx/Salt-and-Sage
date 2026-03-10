import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

async function withImageUrl(ctx: any, recipe: any) {
  if (!recipe) return recipe;
  const imageUrl = recipe.imageId ? await ctx.storage.getUrl(recipe.imageId) : null;
  return { ...recipe, imageUrl };
}

export const list = query({
  args: {},
  handler: async (ctx) => {
    const recipes = await ctx.db.query("recipes").order("desc").collect();
    return Promise.all(recipes.map((r) => withImageUrl(ctx, r)));
  },
});

export const featured = query({
  args: {},
  handler: async (ctx) => {
    const recipes = await ctx.db
      .query("recipes")
      .withIndex("by_featured", (q) => q.eq("featured", true))
      .order("desc")
      .take(6);
    return Promise.all(recipes.map((r) => withImageUrl(ctx, r)));
  },
});

export const recent = query({
  args: { limit: v.number() },
  handler: async (ctx, { limit }) => {
    const recipes = await ctx.db.query("recipes").order("desc").take(limit);
    return Promise.all(recipes.map((r) => withImageUrl(ctx, r)));
  },
});

export const get = query({
  args: { id: v.id("recipes") },
  handler: async (ctx, { id }) => {
    const recipe = await ctx.db.get(id);
    if (!recipe) return null;
    return withImageUrl(ctx, recipe);
  },
});

export const allTags = query({
  args: {},
  handler: async (ctx) => {
    const recipes = await ctx.db.query("recipes").collect();
    const set = new Set<string>();
    for (const r of recipes) for (const t of r.tags) set.add(t);
    return [...set].sort();
  },
});

export const search = query({
  args: { query: v.string(), tag: v.optional(v.string()) },
  handler: async (ctx, { query, tag }) => {
    const all = await ctx.db.query("recipes").order("desc").collect();
    const q = query.trim().toLowerCase();
    const filtered = all.filter((r) => {
      const matchesQ =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.ingredients.some((i: string) => i.toLowerCase().includes(q));
      const matchesTag = !tag || r.tags.map((t: string) => t.toLowerCase()).includes(tag.toLowerCase());
      return matchesQ && matchesTag;
    });
    return Promise.all(filtered.map((r) => withImageUrl(ctx, r)));
  },
});

export const create = mutation({
  args: {
    title: v.string(),
    description: v.string(),
    ingredients: v.array(v.string()),
    instructions: v.array(v.string()),
    tips: v.optional(v.array(v.string())),
    alterations: v.optional(v.array(v.string())),
    prepTime: v.number(),
    cookTime: v.number(),
    servings: v.number(),
    difficulty: v.union(v.literal("easy"), v.literal("medium"), v.literal("hard")),
    tags: v.array(v.string()),
    imageId: v.optional(v.id("_storage")),
    featured: v.boolean(),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    return ctx.db.insert("recipes", { ...args, createdAt: now, updatedAt: now });
  },
});

export const update = mutation({
  args: {
    id: v.id("recipes"),
    title: v.string(),
    description: v.string(),
    ingredients: v.array(v.string()),
    instructions: v.array(v.string()),
    tips: v.optional(v.array(v.string())),
    alterations: v.optional(v.array(v.string())),
    prepTime: v.number(),
    cookTime: v.number(),
    servings: v.number(),
    difficulty: v.union(v.literal("easy"), v.literal("medium"), v.literal("hard")),
    tags: v.array(v.string()),
    imageId: v.optional(v.id("_storage")),
    featured: v.boolean(),
  },
  handler: async (ctx, { id, ...rest }) => {
    await ctx.db.patch(id, { ...rest, updatedAt: Date.now() });
  },
});

export const remove = mutation({
  args: { id: v.id("recipes") },
  handler: async (ctx, { id }) => {
    await ctx.db.delete(id);
  },
});

export const toggleFeatured = mutation({
  args: { id: v.id("recipes") },
  handler: async (ctx, { id }) => {
    const recipe = await ctx.db.get(id);
    if (!recipe) throw new Error("Recipe not found");
    await ctx.db.patch(id, { featured: !recipe.featured, updatedAt: Date.now() });
  },
});

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});
