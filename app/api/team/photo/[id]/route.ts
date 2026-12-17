import { NextRequest } from "next/server";
import { connectDB } from "@/utils/modules/db";
import { TeamMember } from "@/utils/models/TeamMember";

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const params = request.nextUrl.searchParams;
  const type = params.get("type") ?? params.get("variant") ?? "card";
  if (type !== "card" && type !== "portrait" && type !== "avatar") {
    return new Response(null, { status: 400 });
  }
  const field = type === "card" ? "image" : type;
  await connectDB();
  const member = await TeamMember.findOne({
    _id: id, photoVersion: params.get("v"),
  }).select(field).lean<Record<string, string>>();
  const source = member?.[field];
  if (!source) return new Response(null, { status: 404 });
  const [header, bytes] = source.split(",");
  return new Response(new Uint8Array(Buffer.from(bytes, "base64")), {
    headers: { "Content-Type": header.slice(5, -7), "Cache-Control": "public, max-age=86400, immutable" },
  });
}
