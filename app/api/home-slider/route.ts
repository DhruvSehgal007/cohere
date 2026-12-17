import { NextRequest } from "next/server";
import sharp from "sharp";
import { verifyToken } from "@/utils/modules/auth";
import { connectDB } from "@/utils/modules/db";
import { slideFields } from "@/utils/homeSlider";
import { Slide } from "@/utils/models/HomeSlide";

function error(message: string, status = 400) {
  return Response.json({ message }, { status });
}

async function handle(request: NextRequest) {
  const token = request.cookies.get("cohere_token")?.value;
  const admin = token ? await verifyToken(token).catch(() => null) : null;
  if (admin?.role !== "admin") return error("Unauthorized", 401);

  try {
    if (Number(request.headers.get("content-length")) > 4400000) return error("Choose an image up to 4 MB.", 413);
    const data = await request.formData();
    const id = data.get("id");
    const adding = request.method === "POST";
    if (!adding && (typeof id !== "string" || !/^[a-z0-9-]{1,120}$/.test(id))) return error("Invalid slide.");
    await connectDB();
    if (request.method === "DELETE") {
      const result = await Slide.deleteOne({ _id: id });
      if (!result.deletedCount) return error("Slide no longer exists.", 404);
      return Response.json({ success: true });
    }

    const position = Number(data.get("position"));
    if (!Number.isInteger(position) || position < 1 || position > 9999) return error("Choose an order from 1 to 9999.");
    const fields: Record<string, string | number | Buffer> = { position };
    for (const [key, [label, limit]] of Object.entries(slideFields)) {
      const value = data.get(key);
      if (typeof value !== "string" || !value.trim() || value.trim().length > limit) return error(`Check ${label.toLowerCase()}.`);
      const text = value.trim();
      if (key.endsWith("Href") && (!/^(?:\/(?!\/)|https?:\/\/)/i.test(text) || /[\\\s]/.test(text) || !URL.canParse(text, request.url))) {
        return error("Use a site path starting with / or a full HTTP or HTTPS link.");
      }
      fields[key] = text;
    }

    const file = data.get("image");
    if (file instanceof File && file.size) {
      if (file.size > 4194304) return error("Choose an image up to 4 MB.");
      try {
        const input = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 25000000 });
        const { format } = await input.metadata();
        if (!["png", "jpeg", "webp"].includes(format)) return error("Choose a PNG, JPEG or WebP.");
        const { data: photo, info } = await input.rotate().resize({ width: 1440, withoutEnlargement: true })
          .webp({ quality: 90 }).toBuffer({ resolveWithObject: true });
        Object.assign(fields, { photo, width: info.width, height: info.height, version: crypto.randomUUID() });
      } catch {
        return error("Choose a readable image up to 25 megapixels.");
      }
    } else if (adding) return error("Choose an image.");

    if (adding) {
      await Slide.create({ ...fields, _id: crypto.randomUUID() });
    } else {
      const result = await Slide.updateOne({ _id: id }, { $set: fields });
      if (!result.matchedCount) return error("Slide no longer exists.", 404);
    }
    return Response.json({ success: true });
  } catch (cause) {
    console.error("Home slider update failed", cause);
    return error("Unable to update the slider. Please try again.", 500);
  }
}

export { handle as POST, handle as PUT, handle as DELETE };
