"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Mail, RefreshCw, Search } from "lucide-react";

type Subscriber = { _id: string; email: string; createdAt: string };
type NewsletterData = { subscribers: Subscriber[]; total: number; pageSize: number };
type Filters = { search: string; from: string; to: string };
const emptyFilters: Filters = { search: "", from: "", to: "" };

export default function NewsletterPage() {
  const [data, setData] = useState<NewsletterData | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [draft, setDraft] = useState<Filters>(emptyFilters);
  const [filters, setFilters] = useState<Filters>(emptyFilters);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ page: String(page) });
    for (const [key, value] of Object.entries(filters)) {
      if (value) params.set(key, value);
    }
    fetch(`/api/newsletter?${params}`, { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.message || "Unable to load newsletter emails.");
        if (!controller.signal.aborted) setData(result);
      })
      .catch((err: Error) => { if (!controller.signal.aborted) setError(err.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [page, refresh, filters]);

  function reload() { setLoading(true); setError(""); setRefresh((value) => value + 1); }
  function changePage(next: number) { setLoading(true); setError(""); setPage(next); }

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (draft.from && draft.to && draft.from > draft.to) {
      setError("Start date must be on or before end date.");
      return;
    }
    setFilters({ ...draft, search: draft.search.trim() });
    setPage(1);
    reload();
  }

  function clearFilters() {
    setDraft(emptyFilters); setFilters(emptyFilters); setPage(1); reload();
  }

  const hasFilters = Boolean(filters.search || filters.from || filters.to);
  const pageCount = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1;
  const inputClass = "mt-2 h-11 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-800 outline-none focus:border-[#439897] focus:ring-2 focus:ring-[#439897]/15";

  return (
    <div className="p-4 text-[#0d1e1e] sm:p-6 xl:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Newsletter mails</h1>
          <p className="mt-2 text-sm text-gray-500">View subscribers, search email addresses, and filter by signup date.</p>
        </div>
        <button type="button" disabled={loading} onClick={reload} className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-50">
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} aria-hidden="true" /> Refresh
        </button>
      </div>

      <form onSubmit={applyFilters} className="mb-6 rounded-xl border border-gray-200 bg-white p-5">
        <div className="grid items-end gap-4 sm:grid-cols-2 2xl:grid-cols-[minmax(240px,1fr)_180px_180px_auto]">
          <label className="text-sm font-medium text-gray-600">Search email
            <div className="relative">
              <Search size={17} className="pointer-events-none absolute left-3 top-[22px] text-gray-400" aria-hidden="true" />
              <input type="search" maxLength={254} value={draft.search} onChange={(event) => setDraft({ ...draft, search: event.target.value })} placeholder="Search by email or domain" className={`${inputClass} pl-10`} />
            </div>
          </label>
          <label className="text-sm font-medium text-gray-600">From date
            <input type="date" value={draft.from} max={draft.to || undefined} onChange={(event) => setDraft({ ...draft, from: event.target.value })} className={inputClass} />
          </label>
          <label className="text-sm font-medium text-gray-600">To date
            <input type="date" value={draft.to} min={draft.from || undefined} onChange={(event) => setDraft({ ...draft, to: event.target.value })} className={inputClass} />
          </label>
          <div className="flex h-11 items-center gap-3">
            <button type="submit" className="h-full whitespace-nowrap rounded-lg bg-[#439897] px-4 text-sm font-semibold text-white hover:bg-[#367f7e]">Apply filters</button>
            <button type="button" onClick={clearFilters} className="h-full whitespace-nowrap px-1 text-sm text-gray-500 hover:text-gray-900">Clear filters</button>
          </div>
        </div>
        <p className="mt-3 text-xs text-gray-400">Dates include the entire selected day in Indian Standard Time (IST).</p>
      </form>

      {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</p>}

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white" aria-busy={loading}>
        <div className="flex items-center gap-2 border-b border-gray-100 px-5 py-4">
          <Mail size={18} className="text-[#439897]" aria-hidden="true" />
          <h2 className="text-sm font-semibold">{hasFilters ? "Filtered subscribers" : "All subscribers"}</h2>
          {!loading && !error && data && <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-500">{data.total}</span>}
        </div>
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Newsletter subscribers table">
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption className="sr-only">Newsletter email addresses and signup dates, newest first</caption>
            <thead className="border-b border-gray-100 bg-gray-50/70 text-xs font-medium text-gray-500">
              <tr>
                <th scope="col" className="w-16 px-5 py-3 font-medium">No.</th>
                <th scope="col" className="px-5 py-3 font-medium">Email address</th>
                <th scope="col" className="px-5 py-3 font-medium">Subscribed on (IST)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? <tr><td colSpan={3} className="px-5 py-12 text-center text-gray-400" role="status">Loading newsletter emails...</td></tr>
                : error ? <tr><td colSpan={3} className="px-5 py-12 text-center text-gray-400">Unable to display results. Adjust the filters or refresh to try again.</td></tr>
                : !data?.subscribers.length ? <tr><td colSpan={3} className="px-5 py-12 text-center text-gray-400">{hasFilters ? "No emails match these filters. Try another search or clear the filters." : "No newsletter subscribers yet."}</td></tr>
                : data.subscribers.map((subscriber, index) => (
                  <tr key={subscriber._id} className="transition-colors even:bg-gray-50/30 hover:bg-gray-50">
                    <td className="px-5 py-4 text-gray-400">{(page - 1) * data.pageSize + index + 1}</td>
                    <td className="break-all px-5 py-4 font-medium text-gray-700">{subscriber.email}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-gray-500">
                      <time dateTime={subscriber.createdAt}>{new Date(subscriber.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}</time>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 px-5 py-4 text-xs text-gray-500">
          <p aria-live="polite">{!loading && !error && data ? data.total ? `Showing ${(page - 1) * data.pageSize + 1}–${Math.min(page * data.pageSize, data.total)} of ${data.total} subscribers` : "0 subscribers" : "Newsletter subscribers"}</p>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" disabled={loading || Boolean(error) || page <= 1} onClick={() => changePage(page - 1)} className="rounded-md border border-gray-200 px-3 py-2 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40">Previous</button>
            <span>Page {page} of {pageCount}</span>
            <button type="button" disabled={loading || Boolean(error) || !data || page >= pageCount} onClick={() => changePage(page + 1)} className="rounded-md border border-gray-200 px-3 py-2 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
