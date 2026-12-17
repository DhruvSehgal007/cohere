import { randomUUID } from "node:crypto";
import { connectDB } from "./db";
import { PdfFormData } from "../models/PdfFormData";
import { createWebsiteTransport, websiteMailbox } from "./websiteMail";

const day = 86_400_000;
const hour = 3_600_000;
const ist = 5.5 * hour;
const sendHour = 9 * hour;
const job = "daily-pdf-summary";

type MailStatus = {
  status?: "Sending" | "Success" | "Failed";
  attemptedAt?: Date;
  lastSentAt?: Date;
  error?: string;
};
type Schedule = MailStatus & { _id: string; due: Date; lockedUntil: Date; owner?: string };
type TestMail = MailStatus & { _id: string; availableAt: Date };
const testId = "pdf-summary-test";

export async function getDigestStatus() {
  const db = await connectDB();
  const [daily, test] = await Promise.all([
    db.connection.collection<Schedule>("pdf_digest_schedule").findOne({ _id: job }),
    db.connection.collection<TestMail>("pdf_digest_tests").findOne({ _id: testId }),
  ]);
  return { daily, test };
}

function failureMessage(error: unknown) {
  if (!process.env.ZOHO_APP_PASSWORD?.trim()) return "Zoho app password is missing on this server.";
  const code = error && typeof error === "object" && "code" in error ? error.code : null;
  if (code === "EAUTH") return "Zoho rejected the login. Check the app password.";
  if (code === "EENVELOPE") return "Zoho rejected the sender or recipient address.";
  if (code === "ETIMEDOUT" || code === "ECONNECTION" || code === "EDNS") {
    return "Could not connect to Zoho. Check server connectivity to SMTP port 465.";
  }
  return "Unable to prepare or send email. Check MongoDB and Zoho settings.";
}

export async function sendDigestTest() {
  const db = await connectDB();
  const tests = db.connection.collection<TestMail>("pdf_digest_tests");
  const now = new Date();
  await tests.updateOne({ _id: testId }, { $setOnInsert: { availableAt: new Date(0) } }, { upsert: true });
  const claim = await tests.updateOne({ _id: testId, availableAt: { $lte: now } }, {
    $set: { availableAt: new Date(now.getTime() + 60_000), attemptedAt: now, status: "Sending" },
    $unset: { error: "" },
  });
  if (!claim.modifiedCount) return "Please wait one minute between test emails.";
  const filter = { _id: testId, attemptedAt: now };
  try {
    await createWebsiteTransport().sendMail({
      ...digestMessage("Test", []),
      subject: "Cohere PDF summary | Test email",
      text: "This is a test from the PDF Form Data dashboard. The CSV contains headers only. Your daily schedule is unchanged.",
    });
  } catch (error) {
    const message = failureMessage(error);
    await tests.updateOne(filter, { $set: { status: "Failed", error: message } });
    return message;
  }
  await tests.updateOne(filter, { $set: { status: "Success", lastSentAt: new Date() } });
  return "Zoho accepted the test email. Check the inbox and spam folder.";
}
type RequestRow = {
  requestedAt: Date; name: string; organization: string; email: string; mobile: string;
  section: string; documentId: string; fileId: string; filename: string;
};

function cell(value: string) {
  const safe = /^\s*[=+@-]/.test(value) ? "'" + value : value;
  return '"' + safe.replaceAll('"', '""') + '"';
}

export function digestMessage(date: string, rows: RequestRow[]) {
  const counts = new Map<string, { label: string; count: number }>();
  const emails = new Set<string>();
  const csv = ["Date and time (IST),Name,Organization,Email,Mobile,Section,PDF filename,Document ID,File ID"];
  for (const row of rows) {
    const key = JSON.stringify([row.section, row.documentId, row.fileId]);
    const pdf = counts.get(key) ?? { label: row.section + " / " + row.filename, count: 0 };
    pdf.count++;
    counts.set(key, pdf);
    emails.add(row.email.trim().toLowerCase());
    const time = new Date(row.requestedAt.getTime() + ist).toISOString().slice(0, 19).replace("T", " ");
    csv.push([time, row.name, row.organization, row.email, row.mobile, row.section,
      row.filename, row.documentId, row.fileId].map(cell).join(","));
  }
  const text = [
    "PDF download requests for " + date + " (IST)", "",
    "Total requests: " + rows.length,
    "Distinct email addresses: " + emails.size,
    "PDFs requested: " + counts.size, "",
    ...Array.from(counts.values()).sort((a, b) => b.count - a.count)
      .map(({ label, count }) => count + " × " + label),
    "", rows.length ? "The attached CSV includes all submitted details." : "No requests were recorded.",
  ].join("\n");
  return {
    from: { name: "Cohere Website", address: websiteMailbox },
    to: websiteMailbox,
    subject: "Cohere PDF download summary | " + date,
    text,
    attachments: [{ filename: "pdf-requests-" + date + ".csv", contentType: "text/csv; charset=utf-8",
      content: "\uFEFF" + csv.join("\r\n") }],
  };
}

export async function runPdfDigest(now: Date) {
  const db = await connectDB();
  const jobs = db.connection.collection<Schedule>("pdf_digest_schedule");
  const midnight = Math.floor((now.getTime() + ist) / day) * day - ist;
  const today = midnight + sendHour;
  const first = now.getTime() > today ? today + day : today;
  await jobs.updateOne({ _id: job }, {
    $setOnInsert: { due: new Date(first), lockedUntil: new Date(0) },
  }, { upsert: true });

  // Claim a single reporting day across PM2 workers. Failed attempts can retry after the lease.
  const owner = randomUUID();
  const claimed = await jobs.findOneAndUpdate(
    { _id: job, due: { $lte: now }, lockedUntil: { $lte: now } },
    { $set: { owner, lockedUntil: new Date(now.getTime() + 15 * 60_000), attemptedAt: now, status: "Sending" },
      $unset: { error: "" } },
    { returnDocument: "after", includeResultMetadata: false },
  );
  if (!claimed) return;
  const end = claimed.due.getTime() - sendHour;
  const start = end - day;
  const date = new Date(start + ist).toISOString().slice(0, 10);
  try {
    const rows = await PdfFormData.find().where({ requestedAt: { $gte: new Date(start), $lt: new Date(end) } })
      .sort({ requestedAt: 1 }).lean();
    await createWebsiteTransport().sendMail(digestMessage(date, rows));
  } catch (error) {
    await jobs.updateOne({ _id: job, owner }, { $set: { status: "Failed", error: failureMessage(error) } });
    throw error;
  }
  await jobs.updateOne({ _id: job, owner }, {
    $set: { due: new Date(claimed.due.getTime() + day), lockedUntil: new Date(0),
      status: "Success", lastSentAt: new Date() },
    $unset: { owner: "" },
  });
}

export function startPdfDigest() {
  const tick = () => {
    void runPdfDigest(new Date()).catch(() => {
      console.error("PDF summary failed. Check MongoDB and Zoho configuration. A retry is scheduled.");
    });
  };
  tick();
  setInterval(tick, 60_000).unref();
}
