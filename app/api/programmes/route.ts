import { NextRequest, NextResponse } from "next/server";
import { isObjectIdOrHexString } from "mongoose";
import ProgrammeModel from "@/utils/models/Programme";
import { verifyToken } from "@/utils/modules/auth";
import { connectDB } from "@/utils/modules/db";
import { getProgrammes } from "@/utils/modules/programmes";
import { programmeCategories, type ProgrammeInput } from "@/utils/programmes";

function parseProgramme(body: Record<string, unknown>): ProgrammeInput | null {
  const limits = { title: 250, date: 10, category: 100, description: 3000, location: 150, format: 80, audience: 300, bookingUrl: 2048 };
  const values = Object.fromEntries(Object.keys(limits).map((key) => [
    key, typeof body[key] === "string" ? body[key].trim() : "",
  ])) as ProgrammeInput;
  if (Object.entries(limits).some(([key, max]) => values[key as keyof ProgrammeInput].length > max)) return null;
  if (!values.title || !programmeCategories.includes(values.category)) return null;

  const date = new Date(values.date);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date) || !Number.isFinite(date.getTime())
    || date.toISOString().slice(0, 10) !== values.date) return null;
  if (values.bookingUrl) {
    try {
      const url = new URL(values.bookingUrl);
      if (!["https:", "http:"].includes(url.protocol)) return null;
      values.bookingUrl = url.href;
    } catch {
      return null;
    }
  }
  return values;
}

async function handle(request: NextRequest) {
  const token = request.cookies.get("cohere_token")?.value;
  const admin = token ? await verifyToken(token).catch(() => null) : null;
  if (admin?.role !== "admin") return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  try {
    if (request.method === "GET") return NextResponse.json(await getProgrammes());

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ message: "Invalid request." }, { status: 400 });
    }
    if (request.method !== "POST" && !isObjectIdOrHexString(body.id)) {
      return NextResponse.json({ message: "Invalid programme ID." }, { status: 400 });
    }

    if (request.method === "DELETE") {
      await connectDB();
      const programme = await ProgrammeModel.findByIdAndDelete(body.id);
      return programme
        ? NextResponse.json({ success: true })
        : NextResponse.json({ message: "Programme not found." }, { status: 404 });
    }

    const input = parseProgramme(body);
    if (!input) {
      return NextResponse.json({ message: "Check the title, date, category and optional details. Use a valid HTTP or HTTPS booking URL." }, { status: 400 });
    }

    await connectDB();
    if (request.method === "POST") {
      const programme = await ProgrammeModel.create(input);
      return NextResponse.json({ ...input, id: String(programme._id) }, { status: 201 });
    }
    const programme = await ProgrammeModel.findByIdAndUpdate(body.id, { $set: input });
    return programme
      ? NextResponse.json({ ...input, id: body.id })
      : NextResponse.json({ message: "Programme not found." }, { status: 404 });
  } catch (error) {
    console.error("Manage programmes", error);
    return NextResponse.json({ message: "Unable to complete the request. Please try again." }, { status: 500 });
  }
}

export const GET = handle;
export const POST = handle;
export const PUT = handle;
export const DELETE = handle;
