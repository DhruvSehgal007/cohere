import type { EventContent } from "@/utils/eventContent";

export const caseSections = {
  summary: "Summary",
  problem: "Problem Encountered",
  approach: "Our Approach and Intervention",
  goodPractice: "Good Practice",
} as const;

export const caseSectionKeys = Object.keys(caseSections) as (keyof typeof caseSections)[];

export type CaseStudyText = string | EventContent;

export type CaseStudyContent = Record<keyof typeof caseSections, CaseStudyText> & {
  category: string;
  title: string;
  details: { label: string; value: string }[];
  learnings: CaseStudyText[];
};

export type CaseStudyEntry = CaseStudyContent & { id: string };
