import { NextRequest, NextResponse } from "next/server";
import { enquiryFieldNames, validateEnquiry } from "@/utils/enquiries";
import Enquiry from "@/utils/models/Enquiry";
import { connectDB } from "@/utils/modules/db";
import { sendEnquiryEmail } from "@/utils/modules/enquiryMail";
import { isRecaptchaToken, newsletterLimit, verifyRecaptcha } from "@/utils/modules/newsletterCaptcha";

export const runtime = "nodejs";
const success = { message: "Thank you! Your enquiry has been submitted." };

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
  if (contentType !== "application/json") {
    return NextResponse.json({ message: "Expected a JSON submission." }, { status: 415 });
  }

  const maxBytes = 24 * 1024;
  if (Number(request.headers.get("content-length")) > maxBytes) {
    return NextResponse.json({ message: "Request is too large." }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    const reader = request.body?.getReader();
    const decoder = new TextDecoder();
    let raw = "";
    let bytes = 0;
    if (!reader) throw new Error("Empty request");
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel();
        return NextResponse.json({ message: "Request is too large." }, { status: 413 });
      }
      raw += decoder.decode(value, { stream: true });
    }
    body = JSON.parse(raw + decoder.decode());
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)
      || typeof body.id !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.id)) {
    return NextResponse.json({ message: "Invalid submission. Refresh the page and try again." }, { status: 400 });
  }

  const { data, errors, valid } = validateEnquiry(body);
  if (!valid) {
    return NextResponse.json({ message: "Check the highlighted fields.", errors }, { status: 400 });
  }

  if (!isRecaptchaToken(body.captchaToken)) {
    return NextResponse.json({ message: "Please check the reCAPTCHA checkbox." }, { status: 400 });
  }
  const secret = process.env.RECAPTCHA_SECRET_KEY?.trim();
  if (!secret) {
    return NextResponse.json({ message: "Enquiry verification is unavailable. Please try again later." }, { status: 503 });
  }

  const id = body.id;
  try {
    await connectDB();
    const existing = await Enquiry.findById(id).lean();
    if (existing) {
      if (enquiryFieldNames.every((field) => existing[field] === data[field])) {
        return NextResponse.json(success);
      }
      return NextResponse.json({ message: "This enquiry reference was already used. Please submit again." }, { status: 409 });
    }

    const retryAfter = await newsletterLimit(request, "enquiry", 10);
    if (retryAfter) {
      return NextResponse.json({ message: "Too many attempts. Please try again in a few minutes." }, {
        status: 429, headers: { "Retry-After": String(retryAfter) },
      });
    }

    let verified;
    try {
      verified = await verifyRecaptcha(secret, body.captchaToken);
    } catch {
      return NextResponse.json({ message: "Unable to verify reCAPTCHA. Please try again." }, { status: 503 });
    }
    if (!verified) {
      return NextResponse.json({ message: "reCAPTCHA failed or expired. Please check the box again." }, { status: 400 });
    }

    await Enquiry.create({ _id: id, ...data });
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === 11000) {
      return NextResponse.json({ message: "Please try again to confirm your submission." }, { status: 409 });
    }
    console.error("Unable to save enquiry:", id);
    return NextResponse.json({ message: "Unable to submit your enquiry. Please try again." }, { status: 500 });
  }

  let notificationStatus: "sent" | "failed" = "sent";
  try {
    await sendEnquiryEmail(id, data);
  } catch (error) {
    notificationStatus = "failed";
    const code = error && typeof error === "object" && "code" in error ? error.code : "SMTP unavailable";
    console.error("Enquiry notification failed:", id, code);
  }
  try {
    await Enquiry.updateOne({ _id: id }, { notificationStatus });
  } catch {
    console.error("Unable to update enquiry notification status:", id);
  }

  return NextResponse.json(success, { status: 201 });
}
