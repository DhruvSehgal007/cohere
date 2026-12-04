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
