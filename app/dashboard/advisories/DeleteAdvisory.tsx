"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { documentSections, type DocumentSection } from "@/utils/documentSections";

export default function DeleteAdvisory({ id, title, section = "advisories" }: { id: string; title: string; section?: DocumentSection }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function remove() {
    if (busy || !window.confirm(`Delete "${title}"?`)) return;
    const message = `Unable to delete the ${documentSections[section].label.toLowerCase()}.`;
    setBusy(true);
    setError("");
    try {
      const data = new FormData();
      data.set("id", id);
      const response = await fetch(`/api/${section}`, { method: "DELETE", body: data });
      if (!response.ok) throw new Error(message);
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : message);
      setBusy(false);
    }
  }

  return (
    <div>
      <button type="button" onClick={remove} disabled={busy} aria-label={`Delete ${title}`} className="rounded-md border border-red-200 bg-white px-3 py-2 text-red-700 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-red-700 disabled:opacity-50">
        {busy ? "Deleting…" : "Delete"}
      </button>
      {error && <p role="alert" className="mt-1 whitespace-normal text-xs text-red-700">{error}</p>}
    </div>
  );
}
