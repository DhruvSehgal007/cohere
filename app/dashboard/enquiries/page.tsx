import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { enquiryFields, enquiryOptions } from "@/utils/enquiries";
import Enquiry from "@/utils/models/Enquiry";
import { verifyToken } from "@/utils/modules/auth";
import { connectDB } from "@/utils/modules/db";

const pageSize = 25;
const dateFormat = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});
const columns = ["Name", "Company", "Contact", "City", enquiryFields.enquiryType.label, "Message", "Submitted (IST)", "Email status"];
const emailStatus = {
  pending: { label: "Pending", color: "bg-amber-50 text-amber-900" },
  sent: { label: "Sent", color: "bg-emerald-50 text-emerald-800" },
  failed: { label: "Failed", color: "bg-red-50 text-red-800" },
};

async function loadEnquiries(page: number) {
  try {
    await connectDB();
    return await Enquiry.find()
      .sort({ createdAt: -1, _id: -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize + 1)
      .lean();
  } catch (error) {
    console.error("Unable to load enquiries:", error instanceof Error ? error.name : "Unknown error");
    return null;
  }
}

export default async function EnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const token = (await cookies()).get("cohere_token")?.value;
  const admin = token ? await verifyToken(token).catch(() => null) : null;
  if (admin?.role !== "admin") redirect("/login");

  const requested = Number((await searchParams).page);
  const page = Number.isSafeInteger(requested) && requested >= 1 && requested <= 100000 ? requested : 1;
  const enquiries = await loadEnquiries(page);

  return (
    <div className="p-4 text-[#0d1e1e] sm:p-6 xl:p-8">
      <h1 className="mb-6 text-3xl font-bold">Enquiries</h1>
      {enquiries === null && (
        <p role="alert" className="rounded-lg bg-red-50 p-4 text-red-700">Unable to load enquiries. Refresh to try again.</p>
      )}
      {enquiries && (
        <div role="region" aria-label="Enquiries table" tabIndex={0} className="overflow-x-auto rounded-xl border border-[#439897]/25 bg-white focus-visible:outline-2 focus-visible:outline-[#439897]">
          <table className="w-full min-w-[68rem] text-left text-sm">
            <thead className="bg-[#1B3D3C] text-white">
              <tr>
                {columns.map((column) => (
                  <th key={column} scope="col" className="px-4 py-3 font-semibold">{column}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 [&>tr:nth-child(even)]:bg-[#F4F9F8]">
              {enquiries.length === 0 && (
                <tr><td colSpan={columns.length} className="px-4 py-6 text-center text-gray-600">No enquiries on this page.</td></tr>
              )}
              {enquiries.slice(0, pageSize).map((enquiry) => {
                const status = emailStatus[enquiry.notificationStatus];
                const type = enquiryOptions.find((option) => option.value === enquiry.enquiryType)?.label ?? enquiry.enquiryType;
                return (
                  <tr key={enquiry._id} className="align-top">
                    <th scope="row" className="max-w-40 px-4 py-4 font-semibold [overflow-wrap:anywhere]">
                      {enquiry.firstName} {enquiry.lastName}
                    </th>
                    <td className="max-w-40 px-4 py-4 [overflow-wrap:anywhere]">{enquiry.companyName}</td>
                    <td className="max-w-56 px-4 py-4">
                      <a href={`mailto:${encodeURIComponent(enquiry.email)}`} className="text-[#195D60] underline [overflow-wrap:anywhere]">{enquiry.email}</a>
                      <p className="mt-1 text-gray-600">{enquiry.phone}</p>
                    </td>
                    <td className="max-w-32 px-4 py-4 [overflow-wrap:anywhere]">{enquiry.city}</td>
                    <td className="px-4 py-4">{type}</td>
                    <td className="w-56 px-4 py-4">
                      <details>
                        <summary className="cursor-pointer font-medium text-[#195D60]">Read message</summary>
                        <p className="mt-2 whitespace-pre-wrap [overflow-wrap:anywhere]">{enquiry.message}</p>
                      </details>
                    </td>
                    <td className="px-4 py-4">
                      <time dateTime={enquiry.createdAt.toISOString()}>{dateFormat.format(enquiry.createdAt)}</time>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${status.color}`}>{status.label}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {enquiries && (page > 1 || enquiries.length > pageSize) && (
        <nav aria-label="Enquiry pages" className="mt-6 flex items-center gap-5 text-sm">
          {page > 1 && <Link className="font-semibold text-[#195D60] underline" href={`?page=${page - 1}`}>Previous</Link>}
          <span>Page {page}</span>
          {enquiries.length > pageSize && page < 100000 && (
            <Link className="font-semibold text-[#195D60] underline" href={`?page=${page + 1}`}>Next</Link>
          )}
        </nav>
      )}
    </div>
  );
}
