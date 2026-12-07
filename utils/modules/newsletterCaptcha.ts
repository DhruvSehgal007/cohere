import { createHmac } from "node:crypto";
import type { NextRequest } from "next/server";
import NewsletterRateLimit from "@/utils/models/NewsletterRateLimit";

export function isRecaptchaToken(value: unknown): value is string {
  return typeof value === "string" && Boolean(value.trim()) && value.length <= 4096;
}

export async function verifyRecaptcha(secret: string, token: string) {
  const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret, response: token }),
    signal: AbortSignal.timeout(10000),
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Verification unavailable");
  const verification = await response.json();
  const allowedHosts = process.env.RECAPTCHA_ALLOWED_HOSTNAMES?.split(",").map((host) => host.trim()).filter(Boolean);
  return verification?.success === true && (!allowedHosts?.length || allowedHosts.includes(verification.hostname));
}

export async function newsletterLimit(request: NextRequest, scope: "signup" | "enquiry", max: number) {
  // The deployment proxy must overwrite this header instead of trusting client input.
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const windowMs = 10 * 60 * 1000;
  const window = Math.floor(Date.now() / windowMs);
  const digest = createHmac("sha256", process.env.JWT_SECRET!).update(ip).digest("hex");
  const filter = { _id: `${scope}:${digest}:${window}` };
  const update = { $inc: { hits: 1 }, $setOnInsert: { expiresAt: new Date((window + 1) * windowMs) } };
  let limit;
  try {
    limit = await NewsletterRateLimit.findOneAndUpdate(filter, update, { upsert: true, returnDocument: "after" });
  } catch (error) {
    if (!(error && typeof error === "object" && "code" in error && error.code === 11000)) throw error;
    limit = await NewsletterRateLimit.findOneAndUpdate(filter, { $inc: { hits: 1 } }, { returnDocument: "after" });
  }
  return limit && limit.hits <= max ? 0 : Math.ceil(((window + 1) * windowMs - Date.now()) / 1000);
}
