export interface Dietitian {
  slug: string;
  name: string;
  credentials: string;
  role: string;
  focus: string[];
  bio: string;
  photo: string;
  photoAlt: string;
}

export const dietitians: Dietitian[] = [
  {
    slug: "priya-naidu",
    name: "Priya Naidu",
    credentials: "Accredited Practising Dietitian (APD), BSc (Nutrition)",
    role: "Lead Clinical Dietitian",
    focus: ["Metabolic health", "Glucose management", "Prediabetes"],
    bio:
      "Priya spent eight years in a hospital diabetes clinic before deciding the gap was not advice — it was breakfast. She runs the morning floor and most of the glucose-focused consults, translating blood-chemistry into plates people actually want to eat.",
    photo:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=70",
    photoAlt: "Portrait of dietitian Priya Naidu smiling in a sunlit cafe",
  },
  {
    slug: "tom-reilly",
    name: "Tom Reilly",
    credentials: "Accredited Practising Dietitian (APD), MNutrDiet",
    role: "Accredited Practising Dietitian",
    focus: ["PCOS", "Gut health", "Sustainable eating"],
    bio:
      "Tom builds plans people can actually keep, then makes sure the kitchen can cook them by 8am. He developed the lupin-oat pancake batter over a stubborn six months — the dish that convinced us steady mornings don't have to taste like a compromise.",
    photo:
      "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=900&q=70",
    photoAlt: "Portrait of dietitian Tom Reilly in a green sweater in a cafe setting",
  },
  {
    slug: "amelia-koh",
    name: "Amelia Koh",
    credentials: "Accredited Practising Dietitian (APD), MDiet (Sports)",
    role: "Performance Dietitian",
    focus: ["Energy & fatigue", "Endurance fuelling", "Iron deficiency"],
    bio:
      "Amelia trained athletes from rowers to ultramarathoners before joining the floor. Now she maps mornings for shift workers, new parents, and anyone who has stopped trusting their 11am energy.",
    photo:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=70",
    photoAlt: "Portrait of dietitian Amelia Koh by a window",
  },
  {
    slug: "daniel-okoro",
    name: "Daniel Okoro",
    credentials: "Accredited Practising Dietitian (APD), BSc Hons",
    role: "Family & Intuitive Eating Dietitian",
    focus: ["Family nutrition", "Intuitive eating", "Disordered eating recovery"],
    bio:
      "Daniel works with households, not just individuals — building breakfast routines that work for kids, parents, and the 7am chaos in between. He runs the family consults and our intuitive-eating support program.",
    photo:
      "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?auto=format&fit=crop&w=900&q=70",
    photoAlt: "Portrait of dietitian Daniel Okoro at the cafe pass",
  },
];
