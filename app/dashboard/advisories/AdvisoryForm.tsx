"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AdvisoryPdfButton from "@/components/common/AdvisoryPdfButton";
import ResourceDownloadButton from "@/components/common/ResourceDownloadButton";
import type { AdvisoryEntry } from "@/utils/advisories";
import { documentFileUrl, documentSections, type DocumentSection } from "@/utils/documentSections";

const input = "mt-1 block w-full rounded-lg border border-[#439897]/30 bg-white p-2 font-normal";

export default function AdvisoryForm({ entry, section = "advisories" }: { entry?: AdvisoryEntry; section?: DocumentSection }) {
  const router = useRouter();
  const { label, plural, source } = documentSections[section];
  const saveError = `Unable to save the ${label.toLowerCase()}.`;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    if (entry) data.set("id", entry.id);
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`/api/${section}`, { method: entry ? "PUT" : "POST", body: data });
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(result?.message ?? saveError);
      }
      router.push(`/dashboard/${section}`);
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : saveError);
      setBusy(false);
    }
  }

  return (
    <section className="w-full min-w-0 space-y-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <Link href={`/dashboard/${section}`} className="text-sm font-semibold text-[#286567]">Back to {plural}</Link>
      <h1 className="font-avenir text-3xl font-bold text-[#0d1e1e]">{entry ? "Edit" : "Add"} {label}</h1>
      <form onSubmit={submit}>
        <fieldset disabled={busy} className="min-w-0 space-y-5 rounded-xl border border-[#439897]/25 bg-white p-4 sm:p-6">
          <label className="block font-bold">
            Heading
            <input name="title" defaultValue={entry?.title} required maxLength={250} className={input} />
          </label>
          <label className="block font-bold">
            Paragraph
            <textarea name="description" defaultValue={entry?.description} required maxLength={20000} rows={8} className={input} />
          </label>
          <label className="block font-bold">
            {source} (optional)
            <input name="source" defaultValue={entry?.source} maxLength={500} className={input} />
          </label>
          <fieldset className="min-w-0 space-y-2">
            <legend className="font-bold">{label} PDFs</legend>
            {entry?.documents.map((file) => (
              <div key={file.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg bg-[#f1f7f6] p-3">
                <label className="flex items-center gap-2">
                  <input type="checkbox" name="keepDocument" value={file.id} defaultChecked /> Keep PDF
                </label>
                {section === "resources" ? (
                  <ResourceDownloadButton resourceId={entry.id} fileId={file.id} filename={file.name} className="wrap-anywhere text-sm font-semibold text-[#286567] underline">
                    {file.name}
                  </ResourceDownloadButton>
                ) : (
                  <AdvisoryPdfButton url={documentFileUrl(section, entry.id, file.id)} title={file.name} className="wrap-anywhere text-sm font-semibold text-[#286567] underline">
                    {file.name}
                  </AdvisoryPdfButton>
                )}
              </div>
            ))}
            <label className="block font-semibold">
              {entry ? "Add PDFs" : "Upload PDFs"}
              <input type="file" name="pdf" accept=".pdf,application/pdf" multiple required={!entry} className={input} />
            </label>
            <p className="text-sm text-gray-600">New PDFs can be up to 6 MB each. Uploaded attachments can total up to 12 MB.</p>
          </fieldset>
          <div className="space-y-2">
            <label className="block font-bold">
              Card and detail page image (optional)
              <input type="file" name="image" accept="image/jpeg,image/png,image/webp" className={input} />
            </label>
            {entry?.image && (
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <a href={documentFileUrl(section, entry.id, entry.image.id)} target="_blank" rel="noreferrer" className="font-semibold text-[#286567] underline">View current image</a>
                <label className="flex items-center gap-2"><input type="checkbox" name="removeImage" value="yes" /> Remove current image</label>
              </div>
            )}
            <p className="text-sm text-gray-600">JPEG, PNG, or WebP up to 2 MB.</p>
          </div>
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button type="submit" className="rounded-lg bg-[#367f7e] px-4 py-2 font-semibold text-white disabled:opacity-60">
            {busy ? "Saving…" : entry ? "Save changes" : `Publish ${label}`}
          </button>
        </fieldset>
      </form>
    </section>
  );
}
