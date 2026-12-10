"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { formatProgrammeDate, programmeEventPath, type Programme } from "@/utils/programmes";

const emptyFilters = { name: "", from: "", to: "" };
const pageSize = 15;
const inputClass = "mt-1 block w-full rounded-lg border border-[#439897]/30 bg-white px-3 py-2 font-normal";
const secondaryButton = "rounded-md border border-[#439897]/30 bg-white px-3 py-2 font-semibold text-[#286567] hover:bg-[#eaf4f3] focus-visible:outline-2 focus-visible:outline-[#286567] disabled:opacity-50";

export default function ProgrammesTable({ programmes }: { programmes: Programme[] }) {
  const router = useRouter();
  const [filters, setFilters] = useState(emptyFilters);
  const [page, setPage] = useState(1);
  const [deleting, setDeleting] = useState<string>();
  const [error, setError] = useState("");
  const name = filters.name.trim().toLowerCase();
  const invalidRange = Boolean(filters.from && filters.to && filters.from > filters.to);
  const filtered = invalidRange ? [] : programmes.filter(({ title, date }) => (
    title.toLowerCase().includes(name) &&
    (!filters.from || date >= filters.from) &&
    (!filters.to || date <= filters.to)
  ));
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const visible = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  function changeFilter(key: keyof typeof emptyFilters, value: string) {
    setFilters((current) => ({ ...current, [key]: value }));
    setPage(1);
  }

  async function remove(programme: Programme) {
    if (deleting || !window.confirm(`Delete "${programme.title}" from Events and Calendar?`)) return;
    setDeleting(programme.id);
    setError("");
    try {
      const response = await fetch("/api/programmes", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: programme.id }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.message ?? "Unable to delete the programme.");
      }
      router.refresh();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unable to delete the programme.");
    } finally {
      setDeleting(undefined);
    }
  }

  return (
    <section className="w-full space-y-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-avenir text-3xl font-bold text-[#0d1e1e]">Programmes</h1>
          <p aria-live="polite" className="mt-1 text-sm text-gray-600">{filtered.length} of {programmes.length} programmes</p>
        </div>
        <Link href="/dashboard/programmes/add" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#286567] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1c4447] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#286567]">
          <Plus size={18} aria-hidden="true" />
          Add Programme
        </Link>
      </div>
      <fieldset className="grid min-w-0 gap-3 rounded-xl border border-[#439897]/25 bg-white p-4 text-sm text-[#0d1e1e] sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto] lg:items-end">
        <legend className="sr-only">Filter programmes</legend>
        <label className="font-semibold">
          Event name
          <input type="search" value={filters.name} onChange={(event) => changeFilter("name", event.target.value)} placeholder="Search event names" className={inputClass} />
        </label>
        <label className="font-semibold">
          From date
          <input type="date" value={filters.from} onChange={(event) => changeFilter("from", event.target.value)} className={inputClass} />
        </label>
        <label className="font-semibold">
          To date
          <input type="date" value={filters.to} onChange={(event) => changeFilter("to", event.target.value)} className={inputClass} />
        </label>
        <button type="button" className={secondaryButton} onClick={() => {
          setFilters(emptyFilters);
          setPage(1);
        }}>Clear filters</button>
      </fieldset>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <div className="overflow-x-auto rounded-xl border border-[#439897]/25 bg-white shadow-sm">
        <table className="w-full min-w-[640px] table-fixed text-left text-sm text-[#0d1e1e]">
          <caption className="sr-only">Programmes</caption>
          <colgroup><col /><col className="w-28 sm:w-36" /><col className="w-32 sm:w-40" /><col className="w-52 sm:w-56" /></colgroup>
          <thead className="border-b border-[#439897]/25 bg-[#f1f7f6] text-[#254f55]">
            <tr>
              <th scope="col" className="px-4 py-3 sm:px-6">Title</th>
              <th scope="col" className="px-3 py-3">Date</th>
              <th scope="col" className="px-3 py-3">Category</th>
              <th scope="col" className="px-4 py-3 text-right sm:px-6">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#439897]/20">
            {visible.map((programme) => (
              <tr key={programme.id} className="transition-colors hover:bg-[#439897]/5 focus-within:bg-[#439897]/5">
                <th scope="row" className="px-4 py-4 font-semibold wrap-anywhere sm:px-6 sm:text-base">{programme.title}</th>
                <td className="px-3 py-4"><time dateTime={programme.date}>{formatProgrammeDate(programme.date)}</time></td>
                <td className="px-3 py-4">{programme.category}</td>
                <td className="px-4 py-3 sm:px-6">
                  <div className="flex justify-end gap-2 whitespace-nowrap font-semibold">
                    <Link href={programmeEventPath(programme)} aria-label={`View ${programme.title}`} className={secondaryButton}>View</Link>
                    <Link href={`/dashboard/programmes/edit/${programme.id}`} aria-label={`Edit ${programme.title}`} className="rounded-md bg-[#eaf4f3] px-3 py-2 text-[#205a55] hover:bg-[#d7ece9] focus-visible:outline-2 focus-visible:outline-[#286567]">Edit</Link>
                    <button type="button" disabled={Boolean(deleting)} onClick={() => void remove(programme)} aria-label={`Delete ${programme.title}`} className="rounded-md px-2 py-2 text-red-700 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-red-700 disabled:opacity-50">
                      {deleting === programme.id ? "Deleting…" : "Delete"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {!visible.length && (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-gray-600">
                  {invalidRange ? "The end date must be on or after the start date." : programmes.length ? "No programmes match these filters." : "No programmes added yet."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {pageCount > 1 && (
        <nav aria-label="Programme pages" className="flex flex-wrap items-center justify-end gap-3 text-sm">
          <span>Page {currentPage} of {pageCount}</span>
          <button type="button" className={secondaryButton} disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>Previous</button>
          <button type="button" className={secondaryButton} disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)}>Next</button>
        </nav>
      )}
    </section>
  );
}
