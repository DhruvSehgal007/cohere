"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { slideFields, type HomeSlide } from "@/utils/homeSlider";

export default function SliderEditor({ slides }: { slides: HomeSlide[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState<HomeSlide | null>(null);
  const [adding, setAdding] = useState(false);
  const [busy, startTransition] = useTransition();
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const template = editing ?? slides[0];

  function open(slide: HomeSlide | null) {
    setEditing(slide);
    setAdding(!slide);
    setNotice("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function save(method: "POST" | "PUT" | "DELETE", data: FormData, id?: string) {
    if (id) data.set("id", id);
    setNotice("");
    setError("");
    startTransition(async () => {
      try {
        const response = await fetch("/api/home-slider", { method, body: data });
        if (!response.ok) {
          const result = await response.json().catch(() => null);
          throw new Error(result?.message || "Could not update the slider.");
        }
        setEditing(null);
        setAdding(false);
        setNotice(method === "DELETE" ? "Slide removed." : "Slide saved.");
        router.refresh();
      } catch (cause) {
        setError(cause instanceof Error ? cause.message : "Unable to save.");
      }
    });
  }

  return (
    <div className="p-4 text-[#0d1e1e] sm:p-6 xl:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Home Slider</h1>
        {!editing && !adding && <button disabled={busy} onClick={() => open(null)}
          className="rounded-lg bg-[#276f6d] px-5 py-3 text-white">Add slide</button>}
      </div>
      <p className="my-4 text-gray-600">Changes appear on the homepage when saved. Lower order numbers appear first.</p>
      {error && <p role="alert" className="mb-4 text-red-700">{error}</p>}
      {notice && <p role="status" className="mb-4 text-teal-800">{notice}</p>}
      {(editing || adding) && (
        <form key={editing?._id ?? "new"} className="mb-6 rounded-xl border border-gray-200 bg-white p-5"
          onSubmit={event => {
            event.preventDefault();
            save(editing ? "PUT" : "POST", new FormData(event.currentTarget), editing?._id);
          }}>
          <h2 className="mb-4 text-xl font-bold">{editing ? "Edit slide" : "Add slide"}</h2>
          <fieldset disabled={busy} className="grid gap-4 disabled:opacity-60 md:grid-cols-2">
            {(Object.keys(slideFields) as (keyof typeof slideFields)[]).map(key => {
              const [label, maxLength] = slideFields[key];
              const props = {
                name: key, maxLength, required: true,
                defaultValue: adding && key === "highlight" ? "" : template?.[key],
                className: "mt-1 w-full rounded-lg border border-gray-300 p-3",
              };
              return (
                <label key={key} className={key === "description" ? "md:col-span-2" : ""}>
                  {label}
                  {key === "description" ? <textarea {...props} rows={3} /> : <input {...props} />}
                </label>
              );
            })}
            <label>Display order
              <input type="number" name="position" required min={1} max={9999}
                defaultValue={editing?.position ?? Math.min(9999, (slides.at(-1)?.position ?? 0) + 1)}
                className="mt-1 w-full rounded-lg border border-gray-300 p-3" />
            </label>
            <label>Slide image
              <input type="file" name="image" required={adding} accept="image/png,image/jpeg,image/webp"
                className="my-2 block w-full file:mr-3 file:rounded file:bg-teal-50 file:p-2" />
              <span className="text-sm text-gray-600">PNG, JPEG or WebP up to 4 MB. {editing && "Leave blank to keep this image."}</span>
            </label>
            <div className="flex gap-3 md:col-span-2">
              <button className="rounded-lg bg-[#276f6d] px-5 py-3 text-white">{busy ? "Saving..." : "Save slide"}</button>
              <button type="button" className="rounded-lg border px-5 py-3"
                onClick={() => { setEditing(null); setAdding(false); setError(""); }}>Cancel</button>
            </div>
          </fieldset>
        </form>
      )}
      {!slides.length && <p>The homepage banner is hidden until you add a slide.</p>}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {slides.map(slide => (
          <article key={slide._id} className="rounded-xl border border-gray-200 bg-white p-5">
            <Image src={slide.image} alt="" unoptimized width={slide.width} height={slide.height}
              className="mb-4 h-40 w-full rounded-lg bg-teal-50 object-contain" />
            <p className="text-sm text-gray-600">Order {slide.position}</p>
            <h2 className="mt-1 text-lg font-bold [overflow-wrap:anywhere]">{slide.line1} {slide.line2} {slide.highlight}</h2>
            <div className="mt-4 flex gap-6">
              <button disabled={busy || adding || !!editing} className="text-teal-800 disabled:opacity-40"
                onClick={() => open(slide)}>Edit</button>
              <button disabled={busy || adding || !!editing} className="text-red-700 disabled:opacity-40"
                onClick={() => {
                  if (window.confirm(slides.length === 1 ? "Remove the last slide and hide the homepage banner?" : `Remove the slide “${slide.highlight}”?`)) {
                    save("DELETE", new FormData(), slide._id);
                  }
                }}>Remove</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
