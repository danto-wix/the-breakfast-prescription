#!/usr/bin/env node
/**
 * One-shot seeder: programmatically creates the 4 Wix CMS collections
 * (Breakfasts, Dietitians, Testimonials, StoryBlocks) and inserts the
 * static rows from src/data/*.ts.
 *
 * Usage:
 *   node scripts/seed-cms.mjs           # create + seed (skips if rows already exist)
 *   node scripts/seed-cms.mjs --force   # delete all rows then re-seed
 *
 * Reads WIX_CLIENT_ID from .env.local.
 */
import "dotenv/config";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { createClient, OAuthStrategy } from "@wix/sdk";
import { items, collections } from "@wix/data";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

// Load .env.local manually (dotenv/config reads .env by default)
try {
  const envText = readFileSync(resolve(ROOT, ".env.local"), "utf8");
  for (const line of envText.split("\n")) {
    const m = line.match(/^([A-Z_]+)=["']?([^"'\n]+)["']?$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
} catch {}

const FORCE = process.argv.includes("--force");
const clientId = process.env.WIX_CLIENT_ID || process.env.PUBLIC_WIX_CLIENT_ID;
if (!clientId) {
  console.error("✘  WIX_CLIENT_ID missing in .env.local");
  process.exit(1);
}

const wix = createClient({
  modules: { items, collections },
  auth: OAuthStrategy({ clientId }),
});

// ── Static seed data (mirrors src/data/*.ts) ─────────────────────────
const BREAKFASTS = [
  { slug: "steady-stack", name: "The Steady Stack", category: "Pancakes", price: 19, calories: 420, proteinG: 28, fibreG: 9, carbsG: 38, fatG: 14, glucoseFriendly: true, tags: ["Glucose-friendly","High Protein","House Miracle"], description: "Three fluffy pancakes built on lupin and oat flour with a whey-protein batter, topped with cinnamon-roasted pear and a spoon of Greek yoghurt.", shortDescription: "Lupin-oat hotcakes with cinnamon pear and a spoon of Greek yoghurt.", dietitianNote: "Lupin flour delivers steady-release carbohydrate with high protein and fibre.", image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1200&q=70", imageAlt: "A tall stack of fluffy golden pancakes" },
  { slug: "9am-anchor", name: "The 9am Anchor", category: "Savoury Bowls", price: 17, calories: 390, proteinG: 31, fibreG: 11, carbsG: 22, fatG: 18, glucoseFriendly: true, tags: ["Glucose-friendly","High Protein","Fibre-first"], description: "Soft-scrambled eggs over a warm white-bean and silverbeet base, smoked salmon, dukkah, and a slick of olive oil.", shortDescription: "Soft scramble, white beans, silverbeet, smoked salmon, dukkah.", dietitianNote: "Fibre-first lays a steadier glucose curve before the protein lands.", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=70", imageAlt: "Top-down savoury breakfast bowl" },
  { slug: "cellular-reset", name: "The Cellular Reset", category: "Smoothie Bowls", price: 16, calories: 340, proteinG: 18, fibreG: 10, carbsG: 32, fatG: 12, glucoseFriendly: true, tags: ["Plant-based","Glucose-friendly","Fibre-first"], description: "Spirulina, matcha and avocado smoothie bowl, finished with chia, hemp, and toasted coconut.", shortDescription: "Spirulina-matcha smoothie bowl, chia, hemp, toasted coconut.", dietitianNote: "L-theanine from matcha pairs with avocado fats to keep glucose flat.", image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=1200&q=70", imageAlt: "Bright green smoothie bowl" },
  { slug: "microbiome-plate", name: "The Micro-Biome Plate", category: "Plates", price: 21, calories: 460, proteinG: 35, fibreG: 8, carbsG: 30, fatG: 22, glucoseFriendly: true, tags: ["Gut Health","Omega-3","Glucose-friendly"], description: "House-cured salmon, soft-boiled egg, pickled radish, dense rye sourdough, and dill kefir.", shortDescription: "House-cured salmon, soft egg, pickled radish, dense rye, dill kefir.", dietitianNote: "Omega-3-rich fish meets prebiotic rye and live-culture kefir.", image: "https://images.unsplash.com/photo-1576402187878-974f70c890a5?auto=format&fit=crop&w=1200&q=70", imageAlt: "Editorial plate with cured salmon and pickled vegetables" },
  { slug: "morning-ferment", name: "The Morning Ferment", category: "Toasts", price: 15, calories: 360, proteinG: 22, fibreG: 12, carbsG: 34, fatG: 14, glucoseFriendly: true, tags: ["Fibre-first","Gut Health","Glucose-friendly"], description: "Sourdough toast with whipped ricotta, slow-cooked apple, kimchi-pumpkin relish and lupin granola.", shortDescription: "Sourdough, ricotta, slow apple, kimchi-pumpkin, lupin granola.", dietitianNote: "Ricotta plus a fermented relish slows the carb hit and seeds the gut.", image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=1200&q=70", imageAlt: "Sourdough toast with toppings" },
  { slug: "pcos-bowl", name: "Hormone-Forward Bowl", category: "Savoury Bowls", price: 18, calories: 430, proteinG: 29, fibreG: 13, carbsG: 28, fatG: 20, glucoseFriendly: true, tags: ["High Protein","Fibre-first","Glucose-friendly"], description: "Slow-cooked oats with flaxseed, tahini, blueberries, hemp seeds, and a soft-boiled egg on the side.", shortDescription: "Inositol-rich oats, flaxseed, tahini, blueberries, hemp, soft egg.", dietitianNote: "Inositol from oats plus omega-rich seeds is our go-to for PCOS plans.", image: "https://images.unsplash.com/photo-1517673400267-0251440c45dc?auto=format&fit=crop&w=1200&q=70", imageAlt: "Oats bowl with blueberries and seeds" },
  { slug: "kid-clinic", name: "Little Lab Pancakes", category: "Pancakes", price: 13, calories: 320, proteinG: 16, fibreG: 6, carbsG: 36, fatG: 9, glucoseFriendly: true, tags: ["High Protein","Glucose-friendly"], description: "Two mini lupin-oat pancakes, banana coins, peanut butter swirl, and a tiny pot of natural yoghurt.", shortDescription: "Mini lupin-oat pancakes, banana, peanut butter, yoghurt pot.", dietitianNote: "Same steady-glucose batter, portioned for kids.", image: "https://images.unsplash.com/photo-1554520735-0a6b8b6ce8b7?auto=format&fit=crop&w=1200&q=70", imageAlt: "Mini stack of pancakes with banana" },
  { slug: "espresso-protein", name: "Espresso Protein", category: "Beverages", price: 8, calories: 180, proteinG: 22, fibreG: 2, carbsG: 9, fatG: 6, glucoseFriendly: true, tags: ["High Protein","Glucose-friendly"], description: "Double-shot espresso shaken cold with grass-fed whey, oat milk, cocoa, and a touch of date sugar.", shortDescription: "Double espresso, whey, oat milk, cocoa, date sugar.", dietitianNote: "Whey alongside caffeine flattens the cortisol-driven glucose bump.", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1200&q=70", imageAlt: "Tall iced coffee in a glass" },
];

const DIETITIANS = [
  { slug: "priya-naidu", name: "Priya Naidu", credentials: "Accredited Practising Dietitian (APD), BSc (Nutrition)", role: "Lead Clinical Dietitian", focus: ["Metabolic health","Glucose management","Prediabetes"], bio: "Priya spent eight years in a hospital diabetes clinic before deciding the gap was not advice — it was breakfast. She runs the morning floor and most of the glucose-focused consults.", photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=70", photoAlt: "Portrait of dietitian Priya Naidu" },
  { slug: "tom-reilly", name: "Tom Reilly", credentials: "Accredited Practising Dietitian (APD), MNutrDiet", role: "Accredited Practising Dietitian", focus: ["PCOS","Gut health","Sustainable eating"], bio: "Tom builds plans people can actually keep, then makes sure the kitchen can cook them by 8am. He developed the lupin-oat pancake batter over a stubborn six months.", photo: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=900&q=70", photoAlt: "Portrait of dietitian Tom Reilly" },
  { slug: "amelia-koh", name: "Amelia Koh", credentials: "Accredited Practising Dietitian (APD), MDiet (Sports)", role: "Performance Dietitian", focus: ["Energy & fatigue","Endurance fuelling","Iron deficiency"], bio: "Amelia trained athletes from rowers to ultramarathoners before joining the floor. Now she maps mornings for shift workers, new parents, and anyone who stopped trusting their 11am energy.", photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=70", photoAlt: "Portrait of dietitian Amelia Koh" },
  { slug: "daniel-okoro", name: "Daniel Okoro", credentials: "Accredited Practising Dietitian (APD), BSc Hons", role: "Family & Intuitive Eating Dietitian", focus: ["Family nutrition","Intuitive eating","Disordered eating recovery"], bio: "Daniel works with households, not just individuals — building breakfast routines that work for kids, parents, and the 7am chaos in between.", photo: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?auto=format&fit=crop&w=900&q=70", photoAlt: "Portrait of dietitian Daniel Okoro" },
];

const TESTIMONIALS = [
  { name: "Hannah Whitlock", quote: "My morning glucose spikes flattened out and I didn't have to give up pancakes to do it. The Steady Stack is unreal.", detail: "Six weeks in. Came for prediabetes, stayed for the coffee." },
  { name: "Daniel Osei", quote: "I stopped skipping breakfast and crashing at 11. Tom mapped my whole month in one sitting.", detail: "Books the 7:30 slot before work most days." },
  { name: "Mei Lin Chua", quote: "It feels like a cafe, not a clinic, but my dietitian still knows exactly what's on my plate.", detail: "Manages PCOS. Orders the 9am Anchor." },
];

const STORYBLOCKS = [
  { heading: "Why we put a clinic inside a cafe", body: "The Breakfast Prescription started because our founder watched her own dietitian write a beautiful plan she never followed. The advice was sound. The mornings were the problem. Between a 7am alarm and a 9am meeting, nobody is weighing oats or balancing macros. So we moved the plan out of the PDF and onto a plate." },
];

// ── Field schemas used when creating each collection ─────────────────
const SCHEMAS = {
  Breakfasts: [
    { key: "name", type: "TEXT" }, { key: "slug", type: "TEXT" }, { key: "category", type: "TEXT" },
    { key: "price", type: "NUMBER" }, { key: "calories", type: "NUMBER" }, { key: "proteinG", type: "NUMBER" },
    { key: "fibreG", type: "NUMBER" }, { key: "carbsG", type: "NUMBER" }, { key: "fatG", type: "NUMBER" },
    { key: "glucoseFriendly", type: "BOOLEAN" }, { key: "tags", type: "ARRAY_STRING" },
    { key: "description", type: "TEXT" }, { key: "shortDescription", type: "TEXT" },
    { key: "dietitianNote", type: "TEXT" }, { key: "image", type: "URL" }, { key: "imageAlt", type: "TEXT" },
  ],
  Dietitians: [
    { key: "name", type: "TEXT" }, { key: "slug", type: "TEXT" },
    { key: "credentials", type: "TEXT" }, { key: "role", type: "TEXT" },
    { key: "focus", type: "ARRAY_STRING" }, { key: "bio", type: "TEXT" },
    { key: "photo", type: "URL" }, { key: "photoAlt", type: "TEXT" },
  ],
  Testimonials: [
    { key: "name", type: "TEXT" }, { key: "quote", type: "TEXT" }, { key: "detail", type: "TEXT" },
  ],
  StoryBlocks: [
    { key: "heading", type: "TEXT" }, { key: "body", type: "TEXT" },
  ],
};

const SEED = { Breakfasts: BREAKFASTS, Dietitians: DIETITIANS, Testimonials: TESTIMONIALS, StoryBlocks: STORYBLOCKS };

async function ensureCollection(id) {
  try {
    await wix.collections.getDataCollection(id);
    console.log(`✓ collection "${id}" exists`);
    return true;
  } catch (e) {
    if (!String(e?.message || e).match(/not found|404/i)) {
      console.warn(`!  could not check collection "${id}":`, e.message || e);
    }
  }
  try {
    await wix.collections.createDataCollection({
      collection: {
        id: id,
        _id: id,
        displayName: id,
        fields: SCHEMAS[id].map((f) => ({ key: f.key, displayName: f.key, type: f.type })),
        permissions: { read: "ANYONE", insert: "SITE_MEMBER_AUTHOR", update: "SITE_MEMBER_AUTHOR", remove: "SITE_MEMBER_AUTHOR" },
      },
    });
    console.log(`+ created collection "${id}"`);
    return true;
  } catch (e) {
    console.error(`✘  could not create collection "${id}":`, e?.message || e);
    return false;
  }
}

async function seedCollection(id, rows) {
  try {
    const existing = await wix.items.query(id).limit(50).find();
    if (existing.items?.length && !FORCE) {
      console.log(`= "${id}" already has ${existing.items.length} rows, skipping (use --force to re-seed)`);
      return;
    }
    if (FORCE && existing.items?.length) {
      for (const r of existing.items) {
        try { await wix.items.remove(id, r._id); } catch {}
      }
      console.log(`× cleared ${existing.items.length} rows from "${id}"`);
    }
    let inserted = 0;
    for (const row of rows) {
      try {
        await wix.items.insert(id, row);
        inserted++;
      } catch (e) {
        console.warn(`  ! row insert failed in ${id}:`, e?.message || e);
      }
    }
    console.log(`+ seeded ${inserted}/${rows.length} rows into "${id}"`);
  } catch (e) {
    console.error(`✘  seed failed for "${id}":`, e?.message || e);
  }
}

async function main() {
  console.log(`Seeding Wix CMS (client ${clientId.slice(0, 8)}…)${FORCE ? " — FORCE mode" : ""}\n`);
  for (const id of Object.keys(SEED)) {
    const ok = await ensureCollection(id);
    if (ok) await seedCollection(id, SEED[id]);
  }
  console.log("\nDone.");
}

main().catch((e) => {
  console.error("fatal:", e);
  process.exit(1);
});
