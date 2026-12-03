"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { defaultRating, starRatings, testimonialLimits, type Testimonial, type TestimonialFields } from "@/utils/testimonialDefaults";

const emptyForm: TestimonialFields = { name: "", role: "", quote: "", rating: defaultRating };
const inputClass = "mt-2 w-full rounded-lg border border-gray-300 bg-white p-3";

async function requestTestimonials(options?: RequestInit): Promise<Testimonial[]> {
  const response = await fetch("/api/testimonials", { cache: "no-store", ...options });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data.testimonials;
}

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const nameInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    requestTestimonials({ signal: controller.signal })
      .then(setTestimonials)
      .catch(() => {
        if (!controller.signal.aborted) setError("Unable to load testimonials. Refresh the page to try again.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  function edit(testimonial: Testimonial) {
    const { _id, name, role = "", quote, rating = defaultRating } = testimonial;
    setEditingId(_id);
    setForm({ name, role, quote, rating });
    setError("");
    setMessage("");
    nameInput.current?.focus();
  }

  async function mutate(method: "POST" | "PUT" | "DELETE", body: object, success: string) {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const updated = await requestTestimonials({
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      setTestimonials(updated);
      setMessage(success);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update testimonials.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const saved = await mutate(editingId ? "PUT" : "POST", { ...form, id: editingId },
      editingId ? "Testimonial updated on the homepage." : "Testimonial added to the homepage.");
    if (saved) resetForm();
  }

  async function remove(testimonial: Testimonial) {
    if (!window.confirm(`Remove the testimonial from ${testimonial.name}?`)) return;
    const removed = await mutate("DELETE", { id: testimonial._id }, "Testimonial removed from the homepage.");
    if (removed && editingId === testimonial._id) resetForm();
  }

  return (
    <div className="p-4 text-[#0d1e1e] sm:p-6 xl:p-8">
      <h1 className="text-3xl font-bold">Testimonials</h1>
      <p className="mb-6 mt-2 text-gray-600">Manage the testimonials displayed on the homepage.</p>
      {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 p-4 text-red-700">{error}</p>}
      {message && <p role="status" className="mb-4 rounded-lg bg-teal-50 p-4 text-teal-800">{message}</p>}

      <form onSubmit={save} className="mb-8 rounded-xl border border-[#439897]/20 bg-white p-4 sm:p-6">
        <h2 className="mb-4 text-xl font-bold">{editingId ? "Edit testimonial" : "Add testimonial"}</h2>
        <fieldset disabled={busy || loading} className="grid gap-5 disabled:opacity-60 md:grid-cols-2">
          <label>
            Client or company name
            <input ref={nameInput} required maxLength={testimonialLimits.name} value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })} className={inputClass} />
          </label>
          <label>
            Role or title (optional)
            <input maxLength={testimonialLimits.role} value={form.role}
              onChange={(event) => setForm({ ...form, role: event.target.value })} className={inputClass} />
          </label>
          <label>
            Star rating
            <select value={form.rating} onChange={(event) => setForm({ ...form, rating: Number(event.target.value) })}
              className={inputClass}>
              {starRatings.map((rating) => (
                <option key={rating} value={rating}>{rating} {rating === 1 ? "star" : "stars"}</option>
              ))}
            </select>
          </label>
          <label className="md:col-span-2">
            Quote
            <textarea required rows={4} maxLength={testimonialLimits.quote} value={form.quote}
              onChange={(event) => setForm({ ...form, quote: event.target.value })} className={inputClass} />
            <span className="block text-sm text-gray-600">{form.quote.length} / {testimonialLimits.quote} characters</span>
          </label>
          <div className="flex flex-wrap gap-3 md:col-span-2">
            <button type="submit" className="rounded-lg bg-[#439897] px-5 py-3 text-white">
              {busy ? "Working..." : editingId ? "Save changes" : "Add testimonial"}
            </button>
            {editingId && <button type="button" onClick={resetForm} className="rounded-lg border px-5 py-3">Cancel</button>}
          </div>
        </fieldset>
      </form>

      <h2 className="mb-4 text-xl font-bold">Current testimonials</h2>
      {loading && <p role="status">Loading testimonials...</p>}
      {!loading && !error && testimonials.length === 0 && <p className="text-gray-600">No testimonials yet. Add one above.</p>}
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {testimonials.map((testimonial) => (
          <li key={testimonial._id} className="min-w-0 rounded-xl border border-[#439897]/20 bg-white p-5 break-words">
            <h3 className="font-semibold">{testimonial.name}</h3>
            <p className="text-sm text-gray-600">{testimonial.role}</p>
            <p className="mt-2 text-sm text-gray-600">{testimonial.rating ?? defaultRating} out of 5 stars</p>
            <blockquote className="mt-3">{testimonial.quote}</blockquote>
            <div className="mt-3 flex gap-3">
              <button type="button" disabled={busy} onClick={() => edit(testimonial)}
                aria-label={`Edit testimonial from ${testimonial.name}`} className="min-h-11 px-2 text-teal-700 disabled:opacity-50">Edit</button>
              <button type="button" disabled={busy} onClick={() => remove(testimonial)}
                aria-label={`Remove testimonial from ${testimonial.name}`} className="min-h-11 px-2 text-red-600 disabled:opacity-50">Remove</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
