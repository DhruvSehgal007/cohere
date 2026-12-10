import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";
import { advisoryImageLimit, advisoryPdfLimit, advisoryUploadLimit } from "@/utils/advisories";
import { verifyToken } from "@/utils/modules/auth";
import type Advisory from "@/utils/models/Advisory";
import type { AdvisoryRecord } from "@/utils/models/Advisory";

function failure(message: string, status: number) {
  return NextResponse.json({ message }, { status });
}

class UploadError extends Error {}

function uploadedFiles(values: FormDataEntryValue[]) {
  return values.filter((item): item is File => item instanceof File && item.size > 0);
}

async function readPdf(file: File, label: string): Promise<AdvisoryRecord["documents"][number]> {
  if (file.size > advisoryPdfLimit) throw new UploadError("Each PDF must be 6 MB or smaller.");
  const data = Buffer.from(await file.arrayBuffer());
  if (data.subarray(0, 5).toString() !== "%PDF-") throw new UploadError("Upload a valid PDF document.");
  return { id: randomUUID(), name: file.name.slice(0, 255), label, type: "application/pdf", size: data.length, data };
}

async function readImage(file: File): Promise<NonNullable<AdvisoryRecord["image"]>> {
  if (file.size > advisoryImageLimit) throw new UploadError("The image must be 2 MB or smaller.");
  try {
    const image = sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 25_000_000 });
    const { format } = await image.metadata();
    if (!format || !["jpeg", "png", "webp"].includes(format)) throw new Error("Unsupported image format");
    const data = await image.rotate().resize({ width: 1600, withoutEnlargement: true }).webp().toBuffer();
    if (data.length > advisoryImageLimit) throw new Error("Image is too large");
    return { id: randomUUID(), name: "advisory-image.webp", type: "image/webp", size: data.length, data };
  } catch {
    throw new UploadError("Upload a valid JPEG, PNG, or WebP image up to 2 MB.");
  }
}

export function createDocumentMutation(openCollection: () => Promise<typeof Advisory>, kind: "advisory" | "resource" | "judgment") {
  const label = kind[0].toUpperCase() + kind.slice(1);
  return async function mutate(request: NextRequest) {
    const token = request.cookies.get("cohere_token")?.value;
    const admin = token ? await verifyToken(token).catch(() => null) : null;
    if (admin?.role !== "admin") return failure("Unauthorized.", 401);
    const origin = request.headers.get("origin");
    const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    if (origin && URL.parse(origin)?.host !== host) return failure("Invalid request origin.", 403);

    if (Number(request.headers.get("content-length")) > advisoryUploadLimit + 256 * 1024) {
      return failure("Files must total 12 MB or less.", 413);
    }
    let form: FormData;
    try {
      form = await request.formData();
    } catch {
      return failure("Invalid form submission.", 400);
    }
    const read = (key: string) => String(form.get(key) ?? "").trim();
    const id = read("id");
    if (request.method !== "POST" && !/^[a-z0-9-]{1,150}$/.test(id)) return failure(`Invalid ${kind} ID.`, 400);

    try {
      const model = await openCollection();
      const filter = { _id: id, deleted: false };
      if (request.method === "DELETE") {
        const result = await model.updateOne(filter, { $set: { deleted: true }, $inc: { __v: 1 } });
        return result.matchedCount ? NextResponse.json({ success: true }) : failure(`${label} not found.`, 404);
      }

      const title = read("title");
      const description = read("description");
      const source = read("source");
      if (!title || title.length > 250 || !description || description.length > 20_000 || source.length > 500) {
        return failure("Enter a heading and paragraph within the field limits.", 400);
      }

      const existing = request.method === "PUT" ? await model.findOne(filter).select("+documents.data +image.data") : null;
      if (request.method === "PUT" && !existing) return failure(`${label} not found.`, 404);
      const keptIds = new Set(form.getAll("keepDocument"));
      const documents = existing?.documents.filter((file) => keptIds.has(file.id)) ?? [];
      const newFiles = uploadedFiles(form.getAll("pdf"));
      const labels = form.getAll("pdfLabel");
      const newImage = uploadedFiles(form.getAll("image"))[0];
      let image = read("removeImage") ? undefined : existing?.image;
      if (newImage) image = await readImage(newImage);
      const total = [...documents.filter((file) => !file.path), ...newFiles].reduce((sum, file) => sum + file.size, image?.size ?? 0);
      if (total > advisoryUploadLimit) return failure("Files must total 12 MB or less.", 413);
      if (!documents.length && !newFiles.length) return failure("Attach at least one PDF.", 400);

      const singlePdfLabel = { resource: "Download PDF", advisory: "View PDF", judgment: "View Judgment PDF" }[kind];
      const uploaded = await Promise.all(newFiles.map((file, index) => {
        const buttonLabel = String(labels[index] ?? "").trim().slice(0, 200);
        return readPdf(file, buttonLabel || (newFiles.length + documents.length === 1 ? singlePdfLabel : file.name.slice(0, 200)));
      }));
      const fields = { title, description, source, documents: [...documents, ...uploaded] };
      if (existing) {
        const result = await model.updateOne(
          { ...filter, __v: existing.get("__v") ?? { $exists: false } },
          {
            $set: image ? { ...fields, image } : fields,
            ...(image ? {} : { $unset: { image: 1 } }),
            $inc: { __v: 1 },
          },
        );
        if (!result.matchedCount) return failure(`This ${kind} changed. Reload it before saving.`, 409);
      } else {
        const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 85).replace(/^-|-$/g, "");
        await model.create({ _id: slug ? `${slug}-${randomUUID()}` : randomUUID(), ...fields, image, position: Date.now() });
      }
      return NextResponse.json({ success: true }, { status: existing ? 200 : 201 });
    } catch (error) {
      if (error instanceof UploadError) return failure(error.message, 400);
      console.error(`Save ${kind}`, error);
      return failure(`Unable to save the ${kind}. Please try again.`, 500);
    }
  }
}
