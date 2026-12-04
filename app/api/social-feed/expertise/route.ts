import { NextRequest, NextResponse } from "next/server";
import { defaultExpertisePost, getLinkedInPost } from "@/utils/linkedinExpertise";
import { verifyToken } from "@/utils/modules/auth";
import { connectDB } from "@/utils/modules/db";

type ExpertisePost = { _id: string; href: string; embed?: string };
const homepage = { _id: "homepage" };

async function collection() {
  const mongoose = await connectDB();
  return mongoose.connection.collection<ExpertisePost>("expertiseposts");
}

export async function GET() {
  try {
    const saved = await (await collection()).findOne(homepage);
    const post = saved ?? getLinkedInPost(process.env.EXPERTISE_LINKEDIN_POST_URL) ?? defaultExpertisePost;
    return NextResponse.json({ href: post.href, embed: post.embed });
  } catch (error) {
    console.error("Load Experts LinkedIn post:", error);
    return NextResponse.json({ message: "Unable to load the Experts LinkedIn post." }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const token = request.cookies.get("cohere_token")?.value;
  const admin = token ? await verifyToken(token).catch(() => null) : null;
  if (admin?.role !== "admin") {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const url = typeof body?.url === "string" ? body.url.trim() : "";
  const post = url.length <= 2048 ? getLinkedInPost(url) : null;
  if (!post) {
    return NextResponse.json({ message: "Enter a public LinkedIn post or embed link." }, { status: 400 });
  }

  let embed = post.embed;
  if (new URL(post.href).hostname === "lnkd.in") {
    try {
      const response = await fetch(post.href, { redirect: "manual", signal: AbortSignal.timeout(5000) });
      const location = response.headers.get("location");
      if (location) embed = getLinkedInPost(location)?.embed;
    } catch {
      // The card can still use the short link to fetch a preview.
    }
  }

  try {
    await (await collection()).updateOne(
      homepage,
      { $set: { href: post.href, embed: embed ?? "" } },
      { upsert: true }
    );
    return NextResponse.json({ href: post.href, embed });
  } catch (error) {
    console.error("Save Experts LinkedIn post:", error);
    return NextResponse.json({ message: "Unable to save the Experts LinkedIn post." }, { status: 500 });
  }
}
