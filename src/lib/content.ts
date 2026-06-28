/**
 * High-level content getters. Each tries the Wix CMS collection first, falls
 * back to the local TS arrays that ship with the build.
 *
 * Wix collection IDs (CMS → Collections, case-sensitive):
 *   - Breakfasts
 *   - Dietitians
 *   - Testimonials
 *   - StoryBlocks
 */
import { queryCollection } from "./wix-cms";
import { dishes as staticDishes, type Dish } from "../data/dishes";
import { dietitians as staticDietitians, type Dietitian } from "../data/dietitians";
import { testimonials as staticTestimonials, type Testimonial } from "../data/testimonials";

// ─── Breakfasts ──────────────────────────────────────────────────────
export async function getDishes(): Promise<{ rows: Dish[]; fromCms: boolean }> {
  return queryCollection<Dish>(
    "Breakfasts",
    (r) => ({
      slug: r.slug ?? r._id,
      name: r.name ?? "Untitled dish",
      category: r.category ?? "Plates",
      price: Number(r.price ?? 0),
      calories: Number(r.calories ?? 0),
      proteinG: Number(r.proteinG ?? 0),
      fibreG: Number(r.fibreG ?? 0),
      carbsG: Number(r.carbsG ?? 0),
      fatG: Number(r.fatG ?? 0),
      glucoseFriendly: Boolean(r.glucoseFriendly),
      tags: Array.isArray(r.tags) ? r.tags : (r.tags ? String(r.tags).split(",").map((s: string) => s.trim()) : []),
      description: r.description ?? "",
      shortDescription: r.shortDescription ?? r.description ?? "",
      dietitianNote: r.dietitianNote ?? "",
      image: r.image ?? "",
      imageAlt: r.imageAlt ?? r.name ?? "Dish",
    }),
    staticDishes,
    { limit: 24, sortField: "_createdDate", sortAsc: true },
  );
}

// ─── Dietitians ──────────────────────────────────────────────────────
export async function getDietitians(): Promise<{ rows: Dietitian[]; fromCms: boolean }> {
  return queryCollection<Dietitian>(
    "Dietitians",
    (r) => ({
      slug: r.slug ?? r._id,
      name: r.name ?? "Dietitian",
      credentials: r.credentials ?? "",
      role: r.role ?? "Accredited Practising Dietitian",
      focus: Array.isArray(r.focus) ? r.focus : (r.focus ? String(r.focus).split(",").map((s: string) => s.trim()) : []),
      bio: r.bio ?? "",
      photo: r.photo ?? "",
      photoAlt: r.photoAlt ?? r.name ?? "Dietitian portrait",
    }),
    staticDietitians,
    { limit: 12, sortField: "_createdDate", sortAsc: true },
  );
}

// ─── Testimonials ────────────────────────────────────────────────────
export async function getTestimonials(): Promise<{ rows: Testimonial[]; fromCms: boolean }> {
  return queryCollection<Testimonial>(
    "Testimonials",
    (r) => ({
      name: r.name ?? "",
      quote: r.quote ?? "",
      detail: r.detail ?? "",
    }),
    staticTestimonials,
    { limit: 12, sortField: "_createdDate", sortAsc: true },
  );
}

// ─── StoryBlocks ─────────────────────────────────────────────────────
export interface StoryBlock {
  heading: string;
  body: string;
}

const staticStoryBlocks: StoryBlock[] = [
  {
    heading: "Why we put a clinic inside a cafe",
    body:
      "The Breakfast Prescription started because our founder watched her own dietitian write a beautiful plan she never followed. The advice was sound. The mornings were the problem. Between a 7am alarm and a 9am meeting, nobody is weighing oats or balancing macros. So we moved the plan out of the PDF and onto a plate.",
  },
];

export async function getStoryBlocks(): Promise<{ rows: StoryBlock[]; fromCms: boolean }> {
  return queryCollection<StoryBlock>(
    "StoryBlocks",
    (r) => ({ heading: r.heading ?? "", body: r.body ?? "" }),
    staticStoryBlocks,
  );
}

export type { Dish, Dietitian, Testimonial };
