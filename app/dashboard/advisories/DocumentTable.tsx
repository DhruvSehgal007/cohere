import { Plus } from "lucide-react";
import Link from "next/link";
import type { AdvisorySummary } from "@/utils/advisories";
import { documentSections, type DocumentSection } from "@/utils/documentSections";
import DeleteAdvisory from "./DeleteAdvisory";

export default function DocumentTable({ entries, section = "advisories" }: { entries: AdvisorySummary[]; section?: DocumentSection }) {
  const { label, heading, plural, publicPath, source } = documentSections[section];
  const dashboardPath = `/dashboard/${section}`;
  return (
    <section className="w-full space-y-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-avenir text-3xl font-bold text-[#0d1e1e]">{heading}</h1>
          <p className="mt-1 text-sm text-gray-600">
            {entries.length} published {entries.length === 1 ? label.toLowerCase() : plural.toLowerCase()}
          </p>
        </div>
        <Link href={`${dashboardPath}/add`} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#286567] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1c4447] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#286567]">
          <Plus size={18} aria-hidden="true" />
          Add {label}
        </Link>
      </div>
      <div className="overflow-x-auto rounded-xl border border-[#439897]/25 bg-white shadow-sm">
        <table className="w-full min-w-[480px] table-fixed text-left text-sm text-[#0d1e1e]">
          <caption className="sr-only">Published {plural.toLowerCase()}</caption>
          <colgroup>
            <col />
            <col className="w-32 sm:w-48" />
            <col className="w-40 sm:w-60" />
          </colgroup>
          <thead className="border-b border-[#439897]/25 bg-[#f1f7f6] text-[#254f55]">
            <tr>
              <th scope="col" className="px-4 py-3 sm:px-6">Title</th>
              <th scope="col" className="whitespace-nowrap px-3 py-3 text-center">{source}</th>
              <th scope="col" className="px-4 py-3 text-right sm:px-6">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#439897]/20">
            {entries.map((entry) => (
              <tr key={entry.id} className="transition-colors hover:bg-[#439897]/5 focus-within:bg-[#439897]/5">
                <th scope="row" className="px-4 py-4 font-semibold wrap-anywhere sm:px-6 sm:text-base">{entry.title}</th>
                <td className="px-3 py-4 text-center wrap-anywhere">{entry.source || "?"}</td>
                <td className="px-4 py-3 sm:px-6">
                  <div className="flex flex-wrap items-start justify-end gap-2 font-semibold">
                    <Link href={`${publicPath}/${entry.id}`} aria-label={`View ${entry.title}`} className="rounded-md border border-[#439897]/30 bg-white px-3 py-2 text-[#286567] hover:bg-[#eaf4f3] focus-visible:outline-2 focus-visible:outline-[#286567]">View</Link>
                    <Link href={`${dashboardPath}/edit/${entry.id}`} aria-label={`Edit ${entry.title}`} className="rounded-md bg-[#eaf4f3] px-3 py-2 text-[#205a55] hover:bg-[#d7ece9] focus-visible:outline-2 focus-visible:outline-[#286567]">Edit</Link>
                    <DeleteAdvisory id={entry.id} title={entry.title} section={section} />
                  </div>
                </td>
              </tr>
            ))}
            {entries.length === 0 && (
              <tr>
                <td colSpan={3} className="px-4 py-10 text-center text-gray-600">No {plural.toLowerCase()} published yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
