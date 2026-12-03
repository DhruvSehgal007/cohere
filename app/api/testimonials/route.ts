import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import TestimonialSection from "@/utils/models/TestimonialSection";
import { verifyToken } from "@/utils/modules/auth";
import { connectDB } from "@/utils/modules/db";
import { defaultRating, defaultTestimonials, starRatings, testimonialLimits } from "@/utils/testimonialDefaults";

const homepage = { _id: "homepage" };

async function initialize() {
  await connectDB();
  return TestimonialSection.findOneAndUpdate(
    homepage,
    { $setOnInsert: { testimonials: defaultTestimonials } },
    { upsert: true, returnDocument: "after" }
  );
}

export async function GET() {
  try {
    const section = await initialize();
    return NextResponse.json({ testimonials: section.testimonials });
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
  if (method !== "DELETE" && Object.entries(fields).some(([key, value]) =>
    !value || value.length > testimonialLimits[key as keyof typeof fields]
  )) {
    return NextResponse.json({ message: "Enter a client name, role and quote within the character limits." }, { status: 400 });
  }
  if (method !== "DELETE" && rating !== undefined && !starRatings.some((stars) => stars === rating)) {
    return NextResponse.json({ message: "Choose a rating from 1 to 5 stars." }, { status: 400 });
  }

  try {
    await initialize();
    const filter = method === "POST" ? homepage : { ...homepage, "testimonials._id": id };
    const update = method === "POST"
      ? { $push: { testimonials: { ...fields, rating: rating ?? defaultRating } } }
      : method === "DELETE"
        ? { $pull: { testimonials: { _id: id } } }
        : { $set: {
            "testimonials.$.name": fields.name,
            "testimonials.$.role": fields.role,
            "testimonials.$.quote": fields.quote,
            ...(rating === undefined ? {} : { "testimonials.$.rating": rating }),
          } };
    const section = await TestimonialSection.findOneAndUpdate(filter, update, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!section) {
      return NextResponse.json({ message: "Testimonial not found." }, { status: 404 });
    }
    return NextResponse.json({ testimonials: section.testimonials });
  } catch (error) {
    console.error("Save testimonials:", error);
    return NextResponse.json({ message: "Unable to update testimonials. Please try again." }, { status: 500 });
  }
}

export const POST = mutate;
export const PUT = mutate;
export const DELETE = mutate;
