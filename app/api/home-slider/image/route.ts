import { NextRequest } from "next/server";
import { connectDB } from "@/utils/modules/db";
import { Slide } from "@/utils/models/HomeSlide";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams;
  await connectDB();
  const slide = await Slide.findOne({ _id: query.get("id"), version: query.get("v") }).select("photo");
  if (!slide?.photo) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(slide.photo), {
    headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=86400, immutable" },
  });
}
