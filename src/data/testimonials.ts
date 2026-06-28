export interface Testimonial {
  name: string;
  quote: string;
  detail: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Hannah Whitlock",
    quote:
      "My morning glucose spikes flattened out and I didn't have to give up pancakes to do it. The Steady Stack is unreal.",
    detail: "Six weeks in. Came for prediabetes, stayed for the coffee.",
  },
  {
    name: "Daniel Osei",
    quote:
      "I stopped skipping breakfast and crashing at 11. Tom mapped my whole month in one sitting.",
    detail: "Books the 7:30 slot before work most days.",
  },
  {
    name: "Mei Lin Chua",
    quote:
      "It feels like a cafe, not a clinic, but my dietitian still knows exactly what's on my plate.",
    detail: "Manages PCOS. Orders the 9am Anchor.",
  },
];
