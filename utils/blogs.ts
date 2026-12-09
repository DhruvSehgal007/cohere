import type { EventContent } from "@/utils/eventContent";

export type BlogSummary = {
  slug: string;
  title: string;
  description: string;
  image: string;
  category: string;
  featured: boolean;
};

export type BlogPost = BlogSummary & {
  authorName: string;
  authorRole: string;
  content: EventContent;
};

export const blogCategory = "Insights & Resources";
