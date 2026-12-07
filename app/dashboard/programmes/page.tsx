"use client";

import { useEffect, useState, type FormEvent } from "react";
import { formatProgrammeDate, programmeCategories, type Programme, type ProgrammeInput } from "@/utils/programmes";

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
const inputStyle = "mt-1 w-full rounded-lg border border-[#B8D5D5] bg-white px-3 py-2 font-normal";
const buttonStyle = "rounded-lg bg-[#439897] px-4 py-2 font-semibold text-white disabled:opacity-60";

export default function ProgrammesDashboard() {
  const [programmes, setProgrammes] = useState<Programme[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("/api/programmes", { signal: controller.signal });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        setProgrammes(data);
      } catch (error) {
        if (!controller.signal.aborted) setError(error instanceof Error ? error.message : "Unable to load programmes.");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, []);

  function resetForm() {
    setForm(emptyForm);
    setEditing(null);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await update(editing ? "PUT" : "POST", { ...form, id: editing });
  }

  async function update(method: "POST" | "PUT" | "DELETE", body: object) {
    setSaving(true);
    setError("");
    setStatus("");
    try {
      const response = await fetch("/api/programmes", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      if (method === "DELETE") {
        const { id } = body as { id: string };
        setProgrammes((current) => current.filter((item) => item.id !== id));
        if (editing === id) resetForm();
        setStatus("Programme deleted.");
      } else {
        setProgrammes((current) =>
          [...current.filter((item) => item.id !== data.id), data as Programme]
            .sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id)),
        );
        resetForm();
        setStatus("Programme saved.");
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unable to save the change.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6 text-[#1B3D3C]">
      <h1 className="text-2xl font-bold">Programmes</h1>
      <form id="programme-form" onSubmit={save} className="space-y-4 rounded-xl border border-[#B8D5D5] bg-white p-5">
        <h2 className="text-lg font-bold">{editing ? "Edit programme" : "Add programme"}</h2>
        <fieldset disabled={loading || saving} className="grid gap-4 sm:grid-cols-2">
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
            <textarea className={inputStyle} rows={3} maxLength={3000} value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })} />
          </label>
        </fieldset>
        <div className="flex items-center gap-4">
          <button type="submit" disabled={loading || saving} className={buttonStyle}>{editing ? "Save changes" : "Add programme"}</button>
          {editing && <button type="button" disabled={saving} onClick={resetForm}>Cancel</button>}
        </div>
        {error && <p role="alert" className="text-red-700">{error}</p>}
        {status && <p role="status">{status}</p>}
      </form>

      <section className="rounded-xl border border-[#B8D5D5] bg-white p-5">
        <h2 className="text-lg font-bold">Saved programmes</h2>
        {loading && <p className="mt-3">Loading programmes…</p>}
        {!loading && !error && !programmes.length && <p className="mt-3">No programmes added yet.</p>}
        <ul className="divide-y divide-[#EBEEEE]">
          {programmes.map((programme) => (
            <li key={programme.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="font-semibold">{programme.title}</p>
                <p className="text-sm"><time dateTime={programme.date}>{formatProgrammeDate(programme.date)}</time> · {programme.category}</p>
              </div>
              <div className="flex gap-3">
                <button type="button" className={buttonStyle} disabled={saving} onClick={() => {
                  setForm(programme);
                  setEditing(programme.id);
                  setError("");
                  setStatus("");
                  document.getElementById("programme-form")?.scrollIntoView({ behavior: "smooth" });
                }}>Edit</button>
                <button type="button" className="px-2 font-semibold text-red-700" disabled={saving} onClick={() => {
                  if (window.confirm(`Delete “${programme.title}” from the calendar?`)) void update("DELETE", { id: programme.id });
                }}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
