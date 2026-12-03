export type TestimonialFields = {
  name: string;
  role: string;
  quote: string;
  rating: number;
};

export type Testimonial = TestimonialFields & { _id: string };

export const testimonialLimits = { name: 60, role: 60, quote: 260 };
export const starRatings = [1, 2, 3, 4, 5] as const;
export const defaultRating = 5;

export const defaultTestimonials: TestimonialFields[] = [
  {
    quote:
      "What we liked best about Devika and her team was that they were thorough, detail-oriented & highly ethical. They also provided us with very practical advise on how to deal with complex situations in our workplace.",
    name: "FEEDBACK INFRA",
    role: "VP Operations",
    rating: defaultRating,
  },
  {
    quote:
      "Their strategic guidance transformed how we approach workplace culture. Thorough, insightful and always available when we needed a trusted partner to navigate difficult decisions.",
    name: "NORTHWIND CO.",
    role: "Head of HR",
    rating: defaultRating,
  },
  {
    quote:
      "A rare blend of empathy and rigor. The team delivered practical frameworks that our leadership still uses today to resolve complex people challenges.",
    name: "ACME LOGISTICS",
    role: "Director, People",
    rating: defaultRating,
  },
  {
    quote:
      "Professional, ethical and deeply knowledgeable. They helped us build policies that scaled with the business without losing our human-first values.",
    name: "BLUEHARBOR",
    role: "COO",
    rating: defaultRating,
  },
  {
    quote:
      "The clarity and structure they brought to our review process was outstanding. We saw measurable improvement in team engagement within a quarter.",
    name: "LUMEN GROUP",
    role: "VP Talent",
    rating: defaultRating,
  },
];
