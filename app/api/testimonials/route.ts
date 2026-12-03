import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import Testimonial from "@/utils/models/Testimonial";
import { verifyToken } from "@/utils/modules/auth";
import { connectDB } from "@/utils/modules/db";
import { defaultRating, starRatings, testimonialLimits } from "@/utils/testimonialDefaults";

async function listTestimonials() {
  const testimonials = await Testimonial.find().sort({ createdAt: 1, _id: 1 }).lean();
  return NextResponse.json({ testimonials });
}

export async function GET() {
  try {
    await connectDB();
    return await listTestimonials();
  } catch (error) {
    console.error("Load testimonials:", error);
    return NextResponse.json({ message: "Unable to load testimonials." }, { status: 500 });
  }
}

async function mutate(request: NextRequest) {
  const token = request.cookies.get("cohere_token")?.value;
  const admin = token ? await verifyToken(token).catch(() => null) : null;
  if (admin?.role !== "admin") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ message: "Invalid testimonial data." }, { status: 400 });
  }

  const { id, name, role, quote, rating } = body;
  const { method } = request;
  if (method !== "POST" && !mongoose.isObjectIdOrHexString(id)) {
    return NextResponse.json({ message: "Invalid testimonial ID." }, { status: 400 });
  }

  const fields = {
    name: typeof name === "string" ? name.trim() : "",
    role: typeof role === "string" ? role.trim() : "",
    quote: typeof quote === "string" ? quote.trim() : "",
  };
  if (method !== "DELETE" && (
    !fields.name || !fields.quote ||
    fields.name.length > testimonialLimits.name ||
    fields.role.length > testimonialLimits.role ||
    fields.quote.length > testimonialLimits.quote
  )) {
    return NextResponse.json({ message: "Enter a client name and quote, and keep all fields within their character limits." }, { status: 400 });
  }
  if (method !== "DELETE" && rating !== undefined && !starRatings.some((stars) => stars === rating)) {
    return NextResponse.json({ message: "Choose a rating from 1 to 5 stars." }, { status: 400 });
  }

  try {
    await connectDB();
    if (method === "POST") {
      await Testimonial.create({ ...fields, rating: rating ?? defaultRating });
    } else {
      const result = method === "DELETE"
        ? await Testimonial.deleteOne({ _id: id })
        : await Testimonial.updateOne(
          { _id: id },
          { $set: { ...fields, ...(rating === undefined ? {} : { rating }) } },
          { runValidators: true }
        );
      const found = "deletedCount" in result ? result.deletedCount : result.matchedCount;
      if (!found) {
        return NextResponse.json({ message: "Testimonial not found." }, { status: 404 });
      }
    }
    return await listTestimonials();
  } catch (error) {
    console.error("Save testimonials:", error);
    return NextResponse.json({ message: "Unable to update testimonials. Please try again." }, { status: 500 });
  }
}

export const POST = mutate;
export const PUT = mutate;
export const DELETE = mutate;
