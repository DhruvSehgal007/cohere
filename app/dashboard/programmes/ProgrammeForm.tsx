"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { programmeCategories, type Programme, type ProgrammeInput } from "@/utils/programmes";

const emptyForm: ProgrammeInput = {
  title: "", date: "", category: programmeCategories[0], description: "",
  location: "", format: "", audience: "", bookingUrl: "",
};
const fields = [
  { name: "title", label: "Programme title", type: "text", maxLength: 250, required: true, placeholder: "KPMG (KGS) · Internal Committee session" },
  { name: "date", label: "Date", type: "date", required: true },
  { name: "location", label: "Location", type: "text", maxLength: 150 },
  { name: "format", label: "Format", type: "text", maxLength: 80, placeholder: "Online or in-person" },
  { name: "audience", label: "Audience", type: "text", maxLength: 300, placeholder: "HR professionals, IC members" },
  { name: "bookingUrl", label: "Booking URL", type: "url", maxLength: 2048 },
] as const;
const inputStyle = "mt-1 w-full rounded-lg border border-[#439897]/30 bg-white px-3 py-2 font-normal";
const buttonStyle = "rounded-lg bg-[#439897] px-4 py-2 font-semibold text-white disabled:opacity-60";

export default function ProgrammeForm({ programme }: { programme?: Programme }) {
  const router = useRouter();
  const [form, setForm] = useState<ProgrammeInput>(() => ({ ...emptyForm, ...programme }));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/programmes", {
        method: programme ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, id: programme?.id }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.message ?? "Unable to save the programme.");
      }
      router.push("/dashboard/programmes");
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unable to save the programme.");
      setSaving(false);
    }
  }

  return (
    <section className="w-full space-y-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <Link href="/dashboard/programmes" className="text-sm font-semibold text-[#286567]">Back to Programmes</Link>
      <h1 className="font-avenir text-3xl font-bold text-[#0d1e1e]">{programme ? "Edit Programme" : "Add Programme"}</h1>
      <form className="space-y-5 rounded-xl border border-[#439897]/25 bg-white p-4 shadow-sm sm:p-6" onSubmit={save}>
        <fieldset disabled={saving} className="grid gap-4 sm:grid-cols-2">
          {fields.map(({ name, label, type, ...attributes }) => (
            <label key={name} className="block font-semibold">
              {label}
              <input className={inputStyle} type={type} {...attributes} value={form[name]}
                onChange={(event) => setForm({ ...form, [name]: event.target.value })} />
            </label>
          ))}
          <label className="block font-semibold">
            Category
            <select className={inputStyle} value={form.category}
              onChange={(event) => setForm({ ...form, category: event.target.value as ProgrammeInput["category"] })}>
              {programmeCategories.map((category) => <option key={category}>{category}</option>)}
            </select>
          </label>
          <label className="block font-semibold sm:col-span-2">
            Description
            <textarea className={inputStyle} rows={6} maxLength={3000} value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })} />
          </label>
        </fieldset>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <button type="submit" disabled={saving} className={buttonStyle}>
          {saving ? "Saving?" : programme ? "Save changes" : "Add Programme"}
        </button>
      </form>
    </section>
  );
}
