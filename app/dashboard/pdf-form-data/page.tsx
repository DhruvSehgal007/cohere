import Link from "next/link";
import { refresh } from "next/cache";
import { getDigestStatus, sendDigestTest } from "@/utils/modules/pdfDigest";
import { websiteMailbox } from "@/utils/modules/websiteMail";
import TestEmail from "./TestEmail";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/utils/modules/auth";
import { connectDB } from "@/utils/modules/db";
import { PdfFormData } from "@/utils/models/PdfFormData";

const pageSize = 25;
type PdfKey = { section: string; documentId: string; fileId: string };

function pdfKey({ section, documentId, fileId }: PdfKey) {
  return JSON.stringify([section, documentId, fileId]);
}
const fields = [
  { name: "name", label: "Name", type: "search" },
  { name: "filename", label: "PDF filename", type: "search" },
  { name: "from", label: "From date (IST)", type: "date" },
  { name: "to", label: "To date (IST)", type: "date" },
] as const;

function literalSearch(value: string) {
  return new RegExp(value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
}

function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  return new Date(value).toJSON()?.slice(0, 10) === value;
}
const dateFormat = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short",
});

async function requireAdmin() {
  const token = (await cookies()).get("cohere_token")?.value;
  const admin = token ? await verifyToken(token).catch(() => null) : null;
  if (admin?.role !== "admin") redirect("/login");
}

async function sendTest() {
  "use server";
  await requireAdmin();
  const result = await sendDigestTest();
  refresh();
  return result;
}

async function EmailPanel() {
  const { daily, test } = await getDigestStatus();
  const retry = daily?.status === "Failed";
  const next = retry ? daily.lockedUntil : daily?.due;
  return (
    <section className="mb-6 rounded-xl border border-gray-200 bg-white p-5 text-sm">
      <h2 className="text-lg font-semibold">Daily PDF summary</h2>
      <p className="mt-1 wrap-anywhere text-gray-600">{websiteMailbox} · Daily at 9 AM IST on AWS</p>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {([["Daily summary", daily], ["Test email", test]] as const).map(([title, record]) => (
          <div key={title} className="rounded-lg bg-gray-50 p-4">
            <div className="mb-2 flex flex-wrap justify-between gap-2 font-semibold">
              {title}
              <span className={record?.status === "Failed" ? "text-red-700" : "text-[#286567]"}>
                {record?.status ?? (record ? "Scheduled" : title === "Test email" ? "Not tested" : "No schedule recorded")}
              </span>
            </div>
            <p>Last sent (IST) · {record?.lastSentAt ? dateFormat.format(record.lastSentAt) : "No successful send recorded"}</p>
            {record?.attemptedAt && <p>Last attempt (IST) · {dateFormat.format(record.attemptedAt)}</p>}
            {title === "Daily summary" && next && <p>{retry ? "Retry from" : "Next scheduled send"} (IST) · {dateFormat.format(next)}</p>}
            {record?.error && <p role="alert" className="mt-2 text-red-700">{record.error}</p>}
          </div>
        ))}
      </div>
      <TestEmail send={sendTest} />
      <p className="mt-3 text-xs text-gray-600">Tests contain no visitor data. Success means Zoho accepted the email. Check the inbox or spam folder to confirm delivery.</p>
    </section>
  );
}

export default async function PdfSubmissions({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requireAdmin();

  const params = await searchParams;
  const filters = new URLSearchParams();
  for (const { name } of fields) {
    const value = params[name];
    if (typeof value === "string" && value.trim()) filters.set(name, value.trim().slice(0, 255));
  }
  const { name, filename, from, to } = Object.fromEntries(filters);
  const error = (from && !validDate(from)) || (to && !validDate(to))
    ? "Enter valid dates."
    : from && to && from > to ? "From date must be on or before To date." : "";
  const query = {
    ...(name && { name: literalSearch(name) }),
    ...(filename && { filename: literalSearch(filename) }),
    ...((from || to) && {
      requestedAt: {
        ...(from && { $gte: new Date(from + "T00:00:00+05:30") }),
        ...(to && { $lte: new Date(to + "T23:59:59.999+05:30") }),
      },
    }),
  };
  function pageUrl(number: number) {
    const search = new URLSearchParams(filters);
    search.set("page", String(number));
    return "?" + search.toString();
  }

  await connectDB();
  const total = error ? 0 : await PdfFormData.countDocuments(query);
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const requested = Number(params.page);
  const page = Number.isSafeInteger(requested) ? Math.min(pages, Math.max(1, requested)) : 1;
  const offset = (page - 1) * pageSize;
  const rows = total ? await PdfFormData.find().where(query).sort({ requestedAt: -1, _id: -1 })
    .skip(offset).limit(pageSize).lean() : [];
  const counts = rows.length ? await PdfFormData.aggregate<{ _id: PdfKey; count: number }>([
    { $match: {
      ...query,
      $or: rows.map(({ section, documentId, fileId }) => ({ section, documentId, fileId })),
    } },
    { $group: {
      _id: { section: "$section", documentId: "$documentId", fileId: "$fileId" },
      count: { $sum: 1 },
    } },
  ]) : [];
  const totals = new Map(counts.map(({ _id, count }) => [pdfKey(_id), count]));

  return (
    <div className="p-4 text-[#0d1e1e] sm:p-6 xl:p-8">
      <h1 className="text-3xl font-bold">PDF Form Data</h1>
      <p className="mt-2 mb-6 text-sm text-gray-600">Download requests ({total}) · Newest first</p>
      <EmailPanel />
      <form key={filters.toString()} method="get" action="/dashboard/pdf-form-data"
        className="mb-6 grid items-end gap-4 rounded-xl border border-gray-200 bg-white p-5 sm:grid-cols-2 xl:grid-cols-4">
        {fields.map(({ name, label, type }) => (
          <label key={name} className="min-w-0 text-sm font-medium text-gray-600">
            {label}
            <input name={name} type={type} defaultValue={filters.get(name) ?? ""} maxLength={255}
              className="mt-2 block h-11 w-full rounded-lg border border-gray-200 px-3 focus:outline-[#286567]" />
          </label>
        ))}
        <div className="flex items-center gap-4 text-sm sm:col-span-2">
          <button className="rounded-lg bg-[#286567] px-4 py-3 font-semibold text-white hover:bg-[#1c4447]">Apply filters</button>
          <a href="/dashboard/pdf-form-data" className="text-gray-600 hover:underline">Clear filters</a>
        </div>
        {error && <p role="alert" className="text-sm text-red-700 sm:col-span-2">{error}</p>}
      </form>
      <p className="mb-3 text-sm text-gray-600">Each PDF count includes all matching download requests across all pages.</p>
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="PDF download requests">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                {["Sr. No.", "Requested (IST)", "Name", "Organization", "Email", "Mobile", "Section", "PDF filename", "PDF requests"].map(label => (
                  <th key={label} scope="col" className="px-4 py-3 font-semibold">{label}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {!rows.length && <tr><td colSpan={9} className="p-10 text-center text-gray-500">
                {error ? "Check the dates above." : filters.size ? "No requests match these filters." : "No PDF requests yet."}
              </td></tr>}
              {rows.map((row, index) => (
                <tr key={String(row._id)} className="wrap-anywhere align-top hover:bg-gray-50">
                  <td className="px-4 py-4 tabular-nums text-gray-500">{offset + index + 1}</td>
                  <td className="whitespace-nowrap px-4 py-4">
                    <time dateTime={row.requestedAt.toISOString()}>{dateFormat.format(row.requestedAt)}</time>
                  </td>
                  <td className="px-4 py-4 font-medium">{row.name}</td>
                  <td className="px-4 py-4">{row.organization}</td>
                  <td className="px-4 py-4">{row.email}</td>
                  <td className="whitespace-nowrap px-4 py-4">{row.mobile}</td>
                  <td className="px-4 py-4 capitalize">{row.section}</td>
                  <td className="min-w-56 px-4 py-4">{row.filename}</td>
                  <td className="px-4 py-4 text-center">
                    <span className="rounded-full bg-teal-50 px-3 py-1 font-semibold tabular-nums text-[#286567]">
                      {totals.get(pdfKey(row)) ?? 0}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {pages > 1 && (
          <nav aria-label="PDF request pages" className="flex justify-end gap-5 border-t border-gray-100 p-4 text-sm">
            {page > 1 && <Link className="text-[#286567] underline" href={pageUrl(page - 1)}>Previous</Link>}
            <span>Page {page} of {pages}</span>
            {page < pages && <Link className="text-[#286567] underline" href={pageUrl(page + 1)}>Next</Link>}
          </nav>
        )}
      </div>
    </div>
  );
}
