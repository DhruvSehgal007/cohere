export const slideFields = {
  line1: ["First heading", 40],
  line2: ["Second heading", 40],
  highlight: ["Highlighted text", 30],
  subtitle: ["Subtitle", 100],
  description: ["Description", 600],
  primaryLabel: ["First button text", 50],
  primaryHref: ["First button link", 500],
  secondaryLabel: ["Second button text", 50],
  secondaryHref: ["Second button link", 500],
} as const;

export type HomeSlide = Record<keyof typeof slideFields, string> & {
  _id: string;
  position: number;
  image: string;
  width: number;
  height: number;
};
