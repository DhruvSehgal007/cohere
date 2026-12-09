import { notFound } from "next/navigation";
import { getBlog } from "@/utils/modules/blogs";
import BlogForm from "../../BlogForm";

export const dynamic = "force-dynamic";

export default async function EditBlogPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const blog = await getBlog(slug);
  if (!blog) notFound();
  return <BlogForm key={slug} blog={blog} />;
}
