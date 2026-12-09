import { defaultBlogs } from "@/utils/blogDefaults";
import type { BlogPost, BlogSummary } from "@/utils/blogs";
import Blog, { type BlogRecord } from "@/utils/models/Blog";
import { connectDB } from "@/utils/modules/db";

const summaryProjection = "_id title description image category featured deleted";

function toSummary(record: Pick<BlogRecord, "_id" | "title" | "description" | "image" | "category" | "featured">): BlogSummary {
  const { _id, title, description, image, category, featured } = record;
  return { slug: _id, title, description, image, category, featured };
}

export async function getBlogSummaries(): Promise<BlogSummary[]> {
  if (process.env.MONGO_URI) await connectDB();
  const records = process.env.MONGO_URI
    ? await Blog.find().select(summaryProjection).sort({ createdAt: -1, _id: 1 }).lean()
    : [];
  const saved = new Map(records.map((record) => [record._id, record]));
  const defaultSlugs = new Set(defaultBlogs.map(({ slug }) => slug));
  const custom = records.filter((record) => !record.deleted && !defaultSlugs.has(record._id)).map(toSummary);
  const existing = defaultBlogs.flatMap(({ slug, title, description, image, category, featured }) => {
    const record = saved.get(slug);
    if (record?.deleted) return [];
    return [record ? toSummary(record) : { slug, title, description, image, category, featured }];
  });
  return [...custom, ...existing];
}

export async function getBlog(slug: string): Promise<BlogPost | undefined> {
  if (process.env.MONGO_URI) {
    await connectDB();
    const record = await Blog.findById(slug).lean();
    if (record) {
      if (record.deleted) return undefined;
      const { authorName, authorRole, content } = record;
      return { ...toSummary(record), authorName, authorRole, content };
    }
  }
  return defaultBlogs.find((blog) => blog.slug === slug);
}
