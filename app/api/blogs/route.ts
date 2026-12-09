import { NextRequest, NextResponse } from "next/server";
import { defaultBlogs } from "@/utils/blogDefaults";
import { normalizeEventContent } from "@/utils/eventContent";
import Blog from "@/utils/models/Blog";
import { verifyToken } from "@/utils/modules/auth";
import { connectDB } from "@/utils/modules/db";

function failure(message: string, status: number) {
  return NextResponse.json({ message }, { status });
}

function isText(value: unknown, max: number, required = true): value is string {
  return typeof value === "string" && value.length <= max && (!required || !!value.trim());
}

async function mutate(request: NextRequest) {
  const token = request.cookies.get("cohere_token")?.value;
  const admin = token ? await verifyToken(token).catch(() => null) : null;
  if (admin?.role !== "admin") return failure("Unauthorized", 401);

  try {
    const raw = await request.text();
    if (raw.length > 6_000_000) return failure("Choose a smaller image or shorten the article.", 413);
    let body: Record<string, unknown>;
    try {
      body = JSON.parse(raw);
    } catch {
      return failure("Invalid request.", 400);
    }
    const slug = body?.slug;
    if (!isText(slug, 150) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      return failure("Enter a URL slug with lowercase letters, numbers and hyphens.", 400);
    }
    const original = defaultBlogs.find((blog) => blog.slug === slug);
    if (request.method === "POST" && original) return failure("That blog URL is already in use.", 409);

    const filter = { _id: slug, deleted: false };
    if (request.method === "DELETE") {
      await connectDB();
      const result = await Blog.updateOne(filter, { $set: { deleted: true } }, { upsert: !!original });
      if (!result.matchedCount && !result.upsertedCount) return failure("Blog not found.", 404);
      return NextResponse.json({ success: true });
    }

    const { title, description, image, category, featured, authorName, authorRole } = body;
    const content = normalizeEventContent(body.content);
    if (!isText(title, 250) || !isText(description, 600) ||
        !isText(category, 100) || !isText(authorName, 150, false) ||
        !isText(authorRole, 200, false) || typeof featured !== "boolean" || !content ||
        !isText(image, 2_800_000, false) ||
        (image !== "" && !/^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/.test(image))) {
      return failure("Check the title, summary, category, cover image and article content.", 400);
    }

    const fields = {
      title: title.trim(), description: description.trim(), category: category.trim(),
      authorName: authorName.trim(), authorRole: authorRole.trim(), image, featured, content,
    };
    await connectDB();
    if (request.method === "POST") {
      await Blog.create({ _id: slug, ...fields, createdAt: new Date() });
    } else {
      const result = await Blog.updateOne(filter, { $set: fields }, { upsert: !!original });
      if (!result.matchedCount && !result.upsertedCount) return failure("Blog not found.", 404);
    }
    return NextResponse.json({ success: true }, { status: request.method === "POST" ? 201 : 200 });
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === 11000) {
      return failure("That blog URL is already in use or the blog was deleted.", 409);
    }
    console.error("Save blog", error);
    return failure("Unable to save the blog. Please try again.", 500);
  }
}

export const POST = mutate;
export const PUT = mutate;
export const DELETE = mutate;
