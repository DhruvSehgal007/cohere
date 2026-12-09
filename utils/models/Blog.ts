import mongoose, { Schema, type Model } from "mongoose";
import type { BlogPost } from "@/utils/blogs";

export type BlogRecord = Omit<BlogPost, "slug"> & {
  _id: string;
  deleted: boolean;
  createdAt: Date;
};

const schema = new Schema<BlogRecord>({
  _id: String,
  title: String,
  description: String,
  image: String,
  category: String,
  featured: Boolean,
  authorName: String,
  authorRole: String,
  content: Schema.Types.Mixed,
  deleted: { type: Boolean, default: false },
  createdAt: Date,
});

const Blog = (mongoose.models.Blog as Model<BlogRecord> | undefined)
  ?? mongoose.model<BlogRecord>("Blog", schema);

export default Blog;
