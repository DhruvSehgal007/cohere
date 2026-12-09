import { Plus } from "lucide-react";
import Link from "next/link";
import { getBlogSummaries } from "@/utils/modules/blogs";

export const dynamic = "force-dynamic";

export default async function BlogsDashboardPage() {
  const blogs = await getBlogSummaries();
  return (
    <section className="w-full space-y-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-avenir text-3xl font-bold text-[#0d1e1e]">Blogs</h1>
          <p className="mt-1 text-sm text-gray-600">
            {blogs.length} published {blogs.length === 1 ? "blog" : "blogs"}
          </p>
        </div>
        <Link href="/dashboard/blogs/add" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#286567] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1c4447] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#286567]">
          <Plus size={18} aria-hidden="true" />
          Add Blog
        </Link>
      </div>
      <div className="overflow-x-auto rounded-xl border border-[#439897]/25 bg-white shadow-sm">
        <table className="w-full min-w-[400px] table-fixed text-left text-sm text-[#0d1e1e]">
          <caption className="sr-only">Published blogs</caption>
          <colgroup>
            <col />
            <col className="w-24 sm:w-28" />
            <col className="w-36 sm:w-44" />
          </colgroup>
          <thead className="border-b border-[#439897]/25 bg-[#f1f7f6] text-[#254f55]">
            <tr>
              <th scope="col" className="px-4 py-3 sm:px-6">Title</th>
              <th scope="col" className="whitespace-nowrap px-3 py-3 text-center">Featured</th>
              <th scope="col" className="px-4 py-3 text-right sm:px-6">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#439897]/20">
            {blogs.map((blog) => (
              <tr key={blog.slug} className="transition-colors hover:bg-[#439897]/5 focus-within:bg-[#439897]/5">
                <th scope="row" className="px-4 py-4 font-semibold wrap-anywhere sm:px-6 sm:text-base">{blog.title}</th>
                <td className="whitespace-nowrap px-3 py-4 text-center">
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${blog.featured ? "bg-[#deefeb] text-[#205a55]" : "bg-gray-100 text-gray-600"}`}>
                    {blog.featured ? "Yes" : "No"}
                  </span>
                </td>
                <td className="px-4 py-3 sm:px-6">
                  <div className="flex justify-end gap-2 whitespace-nowrap font-semibold">
                    <Link href={`/blog/${blog.slug}`} aria-label={`View ${blog.title}`} className="rounded-md border border-[#439897]/30 bg-white px-3 py-2 text-[#286567] hover:bg-[#eaf4f3] focus-visible:outline-2 focus-visible:outline-[#286567]">View</Link>
                    <Link href={`/dashboard/blogs/edit/${blog.slug}`} aria-label={`Edit ${blog.title}`} className="rounded-md bg-[#eaf4f3] px-3 py-2 text-[#205a55] hover:bg-[#d7ece9] focus-visible:outline-2 focus-visible:outline-[#286567]">Edit</Link>
                  </div>
                </td>
              </tr>
            ))}
            {blogs.length === 0 && (
              <tr>
                <td colSpan={3} className="px-4 py-10 text-center text-gray-600">No blogs published yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
