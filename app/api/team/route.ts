import { NextRequest } from "next/server";
import sharp from "sharp";
import { verifyToken } from "@/utils/modules/auth";
import { connectDB } from "@/utils/modules/db";
import { TeamMember } from "@/utils/models/TeamMember";

function error(message: string, status = 400) {
  return Response.json({ message }, { status });
}

async function handle(request: NextRequest) {
  const token = request.cookies.get("cohere_token")?.value;
  const admin = token ? await verifyToken(token).catch(() => null) : null;
  if (admin?.role !== "admin") return error("Unauthorized", 401);

  try {
    if (Number(request.headers.get("content-length")) > 4400000) return error("Keep both images under 4 MB combined.", 413);
    const data = await request.formData();
    const id = data.get("id");
    const adding = request.method === "POST";
    if (!adding && (typeof id !== "string" || !/^[a-z0-9-]{1,120}$/.test(id))) return error("Invalid member.");
    await connectDB();
    if (request.method === "DELETE") {
      const result = await TeamMember.deleteOne({ _id: id });
      if (!result.deletedCount) return error("TeamMember no longer exists.", 404);
      return Response.json({ success: true });
    }

    const name = data.get("name");
    const role = data.get("role");
    const bio = data.get("bio");
    if (typeof name !== "string" || !name.trim() || name.length > 120 ||
        typeof role !== "string" || !role.trim() || role.length > 120 ||
        typeof bio !== "string" || bio.length > 5000) return error("Check the name, role and biography.");

    const fields: Record<string, string> = { name: name.trim(), role: role.trim(), bio: bio.trim() };
    let total = 0;
    for (const [input, field, width] of [
      ["cardImage", "image", 600],
      ["portraitImage", "portrait", 1200],
    ] as const) {
      const file = data.get(input);
      if (!(file instanceof File) || !file.size) {
        if (adding) return error("Choose both a card image and a portrait image.");
        continue;
      }
      total += file.size;
      if (total > 4194304) return error("Keep both images under 4 MB combined.");
      try {
        const photo = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 25000000 });
        const { format } = await photo.metadata();
        if (!["png", "jpeg", "webp"].includes(format)) return error("Choose PNG, JPEG or WebP images.");
        const bytes = await photo.rotate().resize({ width, withoutEnlargement: true })
          .webp({ quality: 90 }).toBuffer();
        fields[field] = "data:image/webp;base64," + bytes.toString("base64");
      } catch {
        return error("Choose readable images up to 25 megapixels each.");
      }
    }
    if (fields.image || fields.portrait) fields.photoVersion = crypto.randomUUID();
    if (adding) {
      await TeamMember.create({ ...fields, _id: crypto.randomUUID() });
    } else {
      const result = await TeamMember.updateOne({ _id: id }, {
        $set: fields,
        ...(fields.image ? { $unset: { avatar: 1 } } : {}),
      });
      if (!result.matchedCount) return error("Member no longer exists.", 404);
    }
    return Response.json({ success: true });
  } catch (cause) {
    console.error("Team update failed", cause);
    return error("Unable to update the team. Please try again.", 500);
  }
}

export { handle as POST, handle as PUT, handle as DELETE };
