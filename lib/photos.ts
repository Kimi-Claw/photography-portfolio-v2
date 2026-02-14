export type PhotoItem = {
  id: number;
  title: string;
  description: string;
  src: string;
  location: string;
  span: "wide" | "tall" | "large" | "normal";
  initialRating: number;
};

export const photos: PhotoItem[] = [
  {
    id: 1,
    title: "Slate Reverie",
    description: "Soft morning haze wraps a minimalist skyline in layered tonal gradients.",
    src: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1400&q=80",
    location: "Zurich",
    span: "large",
    initialRating: 5
  },
  {
    id: 2,
    title: "Quiet Motion",
    description: "Street silhouettes cut through brushed light with calm cinematic rhythm.",
    src: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1200&q=80",
    location: "Oslo",
    span: "tall",
    initialRating: 4
  },
  {
    id: 3,
    title: "Modern Grain",
    description: "Architectural texture and polished stone define a tailored visual cadence.",
    src: "https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?auto=format&fit=crop&w=1200&q=80",
    location: "Milan",
    span: "normal",
    initialRating: 5
  },
  {
    id: 4,
    title: "Amber Drift",
    description: "A restrained accent glow punctuates cool tones in layered depth.",
    src: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80",
    location: "Stockholm",
    span: "wide",
    initialRating: 3
  },
  {
    id: 5,
    title: "Contour Field",
    description: "Organic movement meets geometric framing in a high-fashion composition.",
    src: "https://images.unsplash.com/photo-1499084732479-de2c02d45fc4?auto=format&fit=crop&w=1200&q=80",
    location: "Copenhagen",
    span: "normal",
    initialRating: 4
  },
  {
    id: 6,
    title: "Nocturne Frame",
    description: "Evening reflections and directional contrast shape a refined urban mood.",
    src: "https://images.unsplash.com/photo-1513415564515-763d91423bdd?auto=format&fit=crop&w=1200&q=80",
    location: "Berlin",
    span: "wide",
    initialRating: 5
  }
];
