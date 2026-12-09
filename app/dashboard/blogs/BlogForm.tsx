"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import EventContentEditor from "@/app/dashboard/events/EventContentEditor";
import { blogCategory, type BlogPost } from "@/utils/blogs";
import { paragraphsToEventContent } from "@/utils/eventContent";
import { prepareEventImage } from "@/utils/eventImage";

const blankBlog: BlogPost = {
  slug: "", title: "", description: "", image: "", category: blogCategory,
  featured: false, authorName: "", authorRole: "", content: paragraphsToEventContent([]),
};

const inputClass = "mt-1 block w-full rounded-lg border border-[#439897]/30 bg-white p-2 font-normal";

export default function BlogForm({ blog }: { blog?: BlogPost }) {
  const router = useRouter();
  const [draft, setDraft] = useState(blog ?? blankBlog);
  const [customSlug, setCustomSlug] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const busy = saving || uploading;

  async function upload(file: File) {
    setUploading(true);
    setError("");
    try {
      const image = await prepareEventImage(file);
      setDraft((current) => ({ ...current, image }));
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unable to prepare the cover image.");
    } finally {
      setUploading(false);
    }
  }

  async function save(method: "POST" | "PUT" | "DELETE") {
    if (busy) return;
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/blogs", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(method === "DELETE" ? { slug: draft.slug } : draft),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Unable to save the blog.");
      router.push("/dashboard/blogs");
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unable to save the blog.");
      setSaving(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void save(blog ? "PUT" : "POST");
  }

  return (
    <section className="max-w-4xl space-y-5">
      <Link href="/dashboard/blogs" className="text-sm font-semibold text-[#286567]">Back to Blogs</Link>
      <h1 className="font-avenir text-3xl font-bold text-[#0d1e1e]">{blog ? "Edit Blog" : "Add Blog"}</h1>
      <form onSubmit={submit}>
        <fieldset disabled={busy} className="space-y-5 rounded-xl border border-[#439897]/25 bg-white p-4 sm:p-6">
          <label className="block font-bold">
            Title
            <input required maxLength={250} className={inputClass} value={draft.title} onChange={(event) => {
              const title = event.target.value;
              setDraft((current) => ({
                ...current,
                title,
                slug: blog || customSlug ? current.slug : title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 150).replace(/^-|-$/g, ""),
              }));
            }} />
          </label>
          <label className="block font-bold">
            URL slug
            <input required readOnly={!!blog} maxLength={150} pattern="[a-z0-9]+(?:-[a-z0-9]+)*" className={inputClass} value={draft.slug} onChange={(event) => {
              setCustomSlug(true);
              setDraft({ ...draft, slug: event.target.value });
            }} />
          </label>
          <label className="block font-bold">
            Summary
            <textarea required rows={3} maxLength={600} className={inputClass} value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="font-bold">
              Category
              <input required maxLength={100} className={inputClass} value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} />
            </label>
            <label className="flex items-center gap-2 font-bold">
              <input type="checkbox" checked={draft.featured} onChange={(event) => setDraft({ ...draft, featured: event.target.checked })} />
              Show in Featured Articles
            </label>
            <label className="font-bold">
              Author name
              <input maxLength={150} className={inputClass} value={draft.authorName} onChange={(event) => setDraft({ ...draft, authorName: event.target.value })} />
            </label>
            <label className="font-bold">
              Author role
              <input maxLength={200} className={inputClass} value={draft.authorRole} onChange={(event) => setDraft({ ...draft, authorRole: event.target.value })} />
            </label>
          </div>
          <div className="space-y-2">
            <label className="block font-bold">
              Cover image
              <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" className={inputClass} onChange={(event) => {
                const file = event.currentTarget.files?.[0];
                event.currentTarget.value = "";
                if (file) void upload(file);
              }} />
            </label>
            {draft.image && (
              <>
                <Image src={draft.image} alt="Cover preview" width={240} height={135} unoptimized className="h-auto rounded-lg" />
                <button type="button" className="text-sm font-semibold text-[#286567]" onClick={() => setDraft({ ...draft, image: "" })}>
                  Use default cover
                </button>
              </>
            )}
          </div>
          <EventContentEditor label="Blog content" value={draft.content} disabled={busy} onChange={(content) => setDraft((current) => ({ ...current, content }))} />
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          {busy && <p role="status" className="text-sm text-gray-600">{uploading ? "Preparing cover image…" : "Saving…"}</p>}
          <div className="flex flex-wrap items-center gap-4">
            <button type="submit" className="rounded-lg bg-[#367f7e] px-4 py-2 font-bold text-white disabled:opacity-50">
              {blog ? "Save changes" : "Publish blog"}
            </button>
            {blog && (
              <button type="button" className="font-semibold text-red-700 disabled:opacity-50" onClick={() => {
                if (window.confirm(`Delete “${blog.title}” from the website?`)) void save("DELETE");
              }}>
                Delete blog
              </button>
            )}
          </div>
        </fieldset>
      </form>
    </section>
  );
}
