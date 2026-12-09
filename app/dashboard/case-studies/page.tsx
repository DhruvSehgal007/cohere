import { Plus } from "lucide-react";
import Link from "next/link";
import { getCaseStudies } from "@/utils/modules/caseStudies";
import { requireAdmin } from "./auth";
import DeleteCaseStudy from "./DeleteCaseStudy";

export const dynamic = "force-dynamic";

export default async function CaseStudiesDashboard() {
  await requireAdmin();
  const entries = await getCaseStudies();
  return (
    <section className="w-full space-y-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-avenir text-3xl font-bold text-[#0d1e1e]">Case Study</h1>
          <p className="mt-1 text-sm text-gray-600">
            {entries.length} published {entries.length === 1 ? "case study" : "case studies"}
          </p>
        </div>
        <Link href="/dashboard/case-studies/add" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#286567] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1c4447] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#286567]">
          <Plus size={18} aria-hidden="true" />
          Add Case Study
        </Link>
      </div>
      <div className="overflow-x-auto rounded-xl border border-[#439897]/25 bg-white shadow-sm">
        <table className="w-full min-w-[480px] table-fixed text-left text-sm text-[#0d1e1e]">
          <caption className="sr-only">Published case studies</caption>
          <colgroup>
            <col />
            <col className="w-32 sm:w-48" />
            <col className="w-36 sm:w-44" />
          </colgroup>
          <thead className="border-b border-[#439897]/25 bg-[#f1f7f6] text-[#254f55]">
            <tr>
              <th scope="col" className="px-4 py-3 sm:px-6">Title</th>
              <th scope="col" className="whitespace-nowrap px-3 py-3 text-center">Category</th>
              <th scope="col" className="px-4 py-3 text-right sm:px-6">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#439897]/20">
            {entries.map((entry) => (
              <tr key={entry.id} className="transition-colors hover:bg-[#439897]/5 focus-within:bg-[#439897]/5">
                <th scope="row" className="px-4 py-4 font-semibold wrap-anywhere sm:px-6 sm:text-base">{entry.title}</th>
                <td className="px-3 py-4 text-center wrap-anywhere">{entry.category}</td>
                <td className="px-4 py-3 sm:px-6">
                  <div className="flex flex-wrap items-start justify-end gap-2 font-semibold">
                    <Link href={`/dashboard/case-studies/edit/${entry.id}`} aria-label={`Edit ${entry.title}`} className="rounded-md bg-[#eaf4f3] px-3 py-2 text-[#205a55] hover:bg-[#d7ece9] focus-visible:outline-2 focus-visible:outline-[#286567]">Edit</Link>
                    <DeleteCaseStudy id={entry.id} category={entry.category} />
                  </div>
                </td>
              </tr>
            ))}
            {entries.length === 0 && (
              <tr>
                <td colSpan={3} className="px-4 py-10 text-center text-gray-600">No case studies published yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
