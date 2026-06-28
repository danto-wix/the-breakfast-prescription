export type DishCategory = "Pancakes" | "Savoury Bowls" | "Smoothie Bowls" | "Plates" | "Toasts" | "Beverages";

export type DishTag = "Glucose-friendly" | "High Protein" | "Fibre-first" | "Plant-based" | "Gluten Free" | "Gut Health" | "Omega-3" | "House Miracle";

export interface Dish {
  slug: string;
  name: string;
  category: DishCategory;
  price: number;
  calories: number;
  proteinG: number;
  fibreG: number;
  carbsG: number;
  fatG: number;
  glucoseFriendly: boolean;
  tags: DishTag[];
  description: string;
  shortDescription: string;
  dietitianNote: string;
  image: string;
  imageAlt: string;
}

// Curated 8 dishes — seeded from the spec.
// Images are stock-ish photo URLs (Unsplash) suited to the cafe palette.
export const dishes: Dish[] = [
  {
    slug: "steady-stack",
    name: "The Steady Stack",
    category: "Pancakes",
    price: 19,
    calories: 420,
    proteinG: 28,
    fibreG: 9,
    carbsG: 38,
    fatG: 14,
    glucoseFriendly: true,
    tags: ["Glucose-friendly", "High Protein", "House Miracle"],
    description:
      "Three fluffy pancakes built on lupin and oat flour with a whey-protein batter, topped with cinnamon-roasted pear and a spoon of Greek yoghurt. Tastes like a Sunday treat, lands like a balanced meal.",
    shortDescription: "Lupin-oat hotcakes with cinnamon pear and a spoon of Greek yoghurt.",
    dietitianNote:
      "Lupin flour delivers steady-release carbohydrate with high protein and fibre. We checked the numbers and the stack.",
    image:
      "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1200&q=70",
    imageAlt:
      "Top-down photo of a tall stack of fluffy golden pancakes on a pale ceramic plate, with fresh raspberries and blueberries beside the stack",
  },
  {
    slug: "9am-anchor",
    name: "The 9am Anchor",
    category: "Savoury Bowls",
    price: 17,
    calories: 390,
    proteinG: 31,
    fibreG: 11,
    carbsG: 22,
    fatG: 18,
    glucoseFriendly: true,
    tags: ["Glucose-friendly", "High Protein", "Fibre-first"],
    description:
      "Soft-scrambled eggs over a warm white-bean and silverbeet base, smoked salmon, dukkah, and a slick of olive oil. Fibre-first, protein-led, the breakfast our dietitians order onto the most plans.",
    shortDescription: "Soft scramble, white beans, silverbeet, smoked salmon, dukkah.",
    dietitianNote:
      "Fibre-first lays a steadier glucose curve before the protein lands. Our most-prescribed plate.",
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=70",
    imageAlt:
      "Top-down savoury breakfast bowl with poached eggs, sauteed greens, beans and avocado on a pale plate",
  },
  {
    slug: "cellular-reset",
    name: "The Cellular Reset",
    category: "Smoothie Bowls",
    price: 16,
    calories: 340,
    proteinG: 18,
    fibreG: 10,
    carbsG: 32,
    fatG: 12,
    glucoseFriendly: true,
    tags: ["Plant-based", "Glucose-friendly", "Fibre-first"],
    description:
      "Spirulina, matcha and avocado smoothie bowl, finished with chia, hemp, and toasted coconut. Calm, focused energy with no caffeine spike.",
    shortDescription: "Spirulina-matcha smoothie bowl, chia, hemp, toasted coconut.",
    dietitianNote:
      "L-theanine from matcha pairs with avocado fats to keep glucose flat into the late morning.",
    image:
      "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=1200&q=70",
    imageAlt:
      "Bright green smoothie bowl topped in neat geometric lines of chia seeds, coconut flakes and goji berries",
  },
  {
    slug: "microbiome-plate",
    name: "The Micro-Biome Plate",
    category: "Plates",
    price: 21,
    calories: 460,
    proteinG: 35,
    fibreG: 8,
    carbsG: 30,
    fatG: 22,
    glucoseFriendly: true,
    tags: ["Gut Health", "Omega-3", "Glucose-friendly"],
    description:
      "House-cured salmon, soft-boiled egg, pickled radish, dense rye sourdough, and dill kefir. Built for gut-flora diversity with steady carbs.",
    shortDescription: "House-cured salmon, soft egg, pickled radish, dense rye, dill kefir.",
    dietitianNote:
      "Omega-3-rich fish meets prebiotic rye and live-culture kefir — a synergistic gut-microbiome pairing.",
    image:
      "https://images.unsplash.com/photo-1576402187878-974f70c890a5?auto=format&fit=crop&w=1200&q=70",
    imageAlt:
      "Top-down editorial plate with cured salmon, soft-boiled egg, pickled vegetables and dark rye bread",
  },
  {
    slug: "morning-ferment",
    name: "The Morning Ferment",
    category: "Toasts",
    price: 15,
    calories: 360,
    proteinG: 22,
    fibreG: 12,
    carbsG: 34,
    fatG: 14,
    glucoseFriendly: true,
    tags: ["Fibre-first", "Gut Health", "Glucose-friendly"],
    description:
      "Sourdough toast with whipped ricotta, slow-cooked apple, kimchi-pumpkin relish and lupin granola. Sweet-savoury, fermented, fibre-loaded.",
    shortDescription: "Sourdough, ricotta, slow apple, kimchi-pumpkin, lupin granola.",
    dietitianNote:
      "Ricotta plus a fermented relish slows the carb hit and seeds the gut at the same time.",
    image:
      "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=1200&q=70",
    imageAlt:
      "Two slices of seeded sourdough on a pale ceramic plate with ricotta, fruit and seeds",
  },
  {
    slug: "pcos-bowl",
    name: "Hormone-Forward Bowl",
    category: "Savoury Bowls",
    price: 18,
    calories: 430,
    proteinG: 29,
    fibreG: 13,
    carbsG: 28,
    fatG: 20,
    glucoseFriendly: true,
    tags: ["High Protein", "Fibre-first", "Glucose-friendly"],
    description:
      "Slow-cooked oats with flaxseed, tahini, blueberries, hemp seeds, and a soft-boiled egg on the side. Built around inositol-rich oats for PCOS plans.",
    shortDescription: "Inositol-rich oats, flaxseed, tahini, blueberries, hemp, soft egg.",
    dietitianNote:
      "Inositol from oats plus omega-rich seeds is our go-to for PCOS and insulin-sensitivity plans.",
    image:
      "https://images.unsplash.com/photo-1517673400267-0251440c45dc?auto=format&fit=crop&w=1200&q=70",
    imageAlt:
      "Oats bowl topped with blueberries, hemp seeds and a drizzle of tahini, next to a soft-boiled egg",
  },
  {
    slug: "kid-clinic",
    name: "Little Lab Pancakes",
    category: "Pancakes",
    price: 13,
    calories: 320,
    proteinG: 16,
    fibreG: 6,
    carbsG: 36,
    fatG: 9,
    glucoseFriendly: true,
    tags: ["High Protein", "Glucose-friendly"],
    description:
      "Two mini lupin-oat pancakes, banana coins, peanut butter swirl, and a tiny pot of natural yoghurt. Built for under-12s, approved by their parents' dietitian.",
    shortDescription: "Mini lupin-oat pancakes, banana, peanut butter, yoghurt pot.",
    dietitianNote:
      "Same steady-glucose batter as the Steady Stack, portioned for kids who burn through a stack before school.",
    image:
      "https://images.unsplash.com/photo-1554520735-0a6b8b6ce8b7?auto=format&fit=crop&w=1200&q=70",
    imageAlt:
      "A short stack of mini pancakes topped with banana slices and a yoghurt pot on a pale plate",
  },
  {
    slug: "espresso-protein",
    name: "Espresso Protein",
    category: "Beverages",
    price: 8,
    calories: 180,
    proteinG: 22,
    fibreG: 2,
    carbsG: 9,
    fatG: 6,
    glucoseFriendly: true,
    tags: ["High Protein", "Glucose-friendly"],
    description:
      "Double-shot espresso shaken cold with grass-fed whey, oat milk, cocoa, and a touch of date sugar. Caffeine without the 10am crash.",
    shortDescription: "Double espresso, whey, oat milk, cocoa, date sugar.",
    dietitianNote:
      "Whey alongside caffeine flattens the cortisol-driven glucose bump most morning coffees trigger.",
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1200&q=70",
    imageAlt:
      "Tall iced coffee in a glass with foamy crema on a pale wooden cafe counter",
  },
];

export const dishCategories: { key: string; label: string; predicate: (d: Dish) => boolean }[] = [
  { key: "all", label: "All prescriptions", predicate: () => true },
  { key: "house-miracle", label: "House miracle", predicate: (d) => d.tags.includes("House Miracle") },
  { key: "high-protein", label: "High protein", predicate: (d) => d.tags.includes("High Protein") },
  { key: "fibre-first", label: "Fibre-first", predicate: (d) => d.tags.includes("Fibre-first") },
  { key: "plant-based", label: "Plant-based", predicate: (d) => d.tags.includes("Plant-based") },
  { key: "gut-health", label: "Gut health", predicate: (d) => d.tags.includes("Gut Health") },
];
