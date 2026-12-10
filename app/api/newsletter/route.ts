import { Resolver } from "node:dns/promises";
import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/utils/modules/auth";
import { connectDB } from "@/utils/modules/db";
import NewsletterSubscriber from "@/utils/models/NewsletterSubscriber";
import { isRecaptchaToken, newsletterLimit, verifyRecaptcha } from "@/utils/modules/newsletterCaptcha";
import { normalizeNewsletterEmail } from "@/utils/newsletter";

export const runtime = "nodejs";
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

function isMissingDnsRecord(error: unknown) {
  return error instanceof Error && "code" in error &&
    (error.code === "ENODATA" || error.code === "ENOTFOUND");
}

async function canReceiveMail(domain: string) {
  const resolver = new Resolver({ timeout: 2000, tries: 2 });
  try {
    const records = await resolver.resolveMx(domain);
    if (records.length > 0) {
      return records.some(({ exchange }) => exchange !== "" && exchange !== ".");
    }
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOTFOUND") return false;
    if (!isMissingDnsRecord(error)) throw error;
  }

  // SMTP falls back to the domain's address records when no MX record exists.
  const addresses = await Promise.allSettled([resolver.resolve4(domain), resolver.resolve6(domain)]);
  if (addresses.some((result) => result.status === "fulfilled" && result.value.length > 0)) return true;
  for (const result of addresses) {
    if (result.status === "rejected" && !isMissingDnsRecord(result.reason)) throw result.reason;
  }
  return false;
}

export async function POST(request: NextRequest) {
  try {
    if (Number(request.headers.get("content-length")) > 8192) return json({ message: "Request too large." }, 413);
    let body;
    try { body = await request.json(); } catch { return json({ message: "Invalid request." }, 400); }
    if (!body || typeof body !== "object") return json({ message: "Invalid request." }, 400);
    const email = normalizeNewsletterEmail(body.email);
    if (!email) return json({ message: "Please enter a valid email address." }, 400);
    if (body.website) return json({ message: "Unable to accept this submission." }, 400);
    if (!isRecaptchaToken(body.captchaToken)) {
      return json({ message: "Please check the reCAPTCHA checkbox." }, 400);
    }
    const secret = process.env.RECAPTCHA_SECRET_KEY?.trim();
    if (!secret) return json({ message: "Newsletter verification is not configured yet. Please try again later." }, 503);
    await connectDB();
    const retryAfter = await newsletterLimit(request, "signup", 10);
    if (retryAfter) {
      const response = json({ message: "Too many attempts. Please try again in 10 minutes." }, 429);
      response.headers.set("Retry-After", String(retryAfter));
      return response;
    }
    let verified;
    try {
      verified = await verifyRecaptcha(secret, body.captchaToken);
    } catch {
      return json({ message: "Unable to verify reCAPTCHA. Please try again." }, 503);
    }
    if (!verified) {
      return json({ message: "reCAPTCHA failed or expired. Please check the checkbox again." }, 400);
    }
    try {
      if (!(await canReceiveMail(email.split("@")[1]))) {
        return json({ message: "This email domain cannot receive mail. Check the address and try again." }, 400);
      }
    } catch {
      return json({ message: "Unable to check your email domain right now. Please try again." }, 503);
    }
    // Wait for the unique index before accepting writes, including concurrent first submissions.
    await NewsletterSubscriber.init();
    try {
      await NewsletterSubscriber.updateOne({ email }, { $setOnInsert: { email } }, { upsert: true });
    } catch (error) {
      if (!(error && typeof error === "object" && "code" in error && error.code === 11000)) throw error;
    }
    // Same response for existing addresses to avoid exposing the subscriber list.
    return json({ message: "Thank you! You are subscribed to our newsletter." });
  } catch (error) {
    console.error("Newsletter signup failed:", error instanceof Error ? error.name : "Unknown error");
    return json({ message: "Unable to subscribe right now. Please try again." }, 500);
  }
}

export async function GET(request: NextRequest) {
  const token = request.cookies.get("cohere_token")?.value;
  const admin = token ? await verifyToken(token).catch(() => null) : null;
  if (admin?.role !== "admin") return json({ message: "Unauthorized" }, 401);
  const page = Number(request.nextUrl.searchParams.get("page") || 1);
  if (!Number.isSafeInteger(page) || page < 1 || page > 100000) return json({ message: "Invalid page." }, 400);
  const search = (request.nextUrl.searchParams.get("search") || "").trim();
  const from = request.nextUrl.searchParams.get("from") || "";
  const to = request.nextUrl.searchParams.get("to") || "";
  if (search.length > 254) return json({ message: "Email search must be 254 characters or fewer." }, 400);
  for (const date of [from, to]) {
    if (date && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(`${date}T00:00:00Z`)) || new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) !== date)) {
      return json({ message: "Enter a valid date in YYYY-MM-DD format." }, 400);
    }
  }
  if (from && to && from > to) return json({ message: "Start date must be on or before end date." }, 400);
  const filter: {
    email?: { $regex: string; $options: string };
    createdAt?: { $gte?: Date; $lt?: Date };
  } = {};
  if (search) filter.email = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
  // Inclusive calendar dates in IST, with an exclusive next-day upper boundary.
  if (from || to) filter.createdAt = {
    ...(from ? { $gte: new Date(`${from}T00:00:00+05:30`) } : {}),
    ...(to ? { $lt: new Date(new Date(`${to}T00:00:00+05:30`).getTime() + 86400000) } : {}),
  };
  try {
    await connectDB();
    const pageSize = 50;
    const [subscribers, total] = await Promise.all([
      NewsletterSubscriber.find(filter, { email: 1, createdAt: 1 }).sort({ createdAt: -1, _id: -1 }).skip((page - 1) * pageSize).limit(pageSize).lean(),
      NewsletterSubscriber.countDocuments(filter),
    ]);
    return json({ subscribers, total, page, pageSize });
  } catch {
    return json({ message: "Unable to load newsletter emails. Please try again." }, 500);
  }
}
