"use client";

import { useActionState } from "react";
import { deleteCaseStudy } from "./actions";

export default function DeleteCaseStudy({ id, category }: { id: string; category: string }) {
  const [error, submit, pending] = useActionState(() => deleteCaseStudy(id), "");
  return (
    <form action={submit} onSubmit={(event) => {
      if (!window.confirm(`Delete the case study for "${category}"?`)) event.preventDefault();
    }}>
      <button disabled={pending} aria-label={`Delete ${category}`} className="rounded-md border border-red-200 bg-white px-3 py-2 text-red-700 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-red-700 disabled:opacity-50">{pending ? "Deleting…" : "Delete"}</button>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    </form>
  );
}
