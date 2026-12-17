import { open } from "node:fs/promises";
import { join } from "node:path";
import { Readable } from "node:stream";
import type { getAdvisoryFile } from "@/utils/modules/advisories";
import { parsePdfForm } from "@/utils/pdfForm";
import { PdfFormData } from "@/utils/models/PdfFormData";
import { connectDB } from "@/utils/modules/db";

type FileParams = { params: Promise<{ id: string; file: string }> };

export function createDocumentResponse(
  lookup: typeof getAdvisoryFile,
  directory: "advisory-documents" | "resource-documents" | "judgment-documents",
) {
  return async function serve(request: Request, { params }: FileParams) {
    const { id, file } = await params;
    if (!/^[a-z0-9-]{1,150}$/.test(id) || !/^[a-z0-9-]{1,40}$/.test(file)) {
      return new Response(null, { status: 404 });
    }
    const submit = request.method === "POST";
    let contact: ReturnType<typeof parsePdfForm> = null;
    if (submit) {
      if (!/^application\/json(?:;|$)/i.test(request.headers.get("content-type") ?? "")) {
        return new Response(null, { status: 415 });
      }
      if (Number(request.headers.get("content-length")) > 4096) return new Response(null, { status: 413 });
      contact = parsePdfForm(await request.json().catch(() => null));
      if (!contact) return new Response(null, { status: 400 });
    }
    const attachment = await lookup(id, file);
    if (!attachment) return new Response(null, { status: 404 });
    const pdf = attachment.type === "application/pdf";
    if (pdf && !contact) {
      return new Response("Please complete the download form on the document page.", {
        status: 403, headers: { "Cache-Control": "no-store" },
      });
    }
    if (!pdf && (submit || !attachment.type.startsWith("image/"))) return new Response(null, { status: 404 });

    const originalName = attachment.name;
    const filename = encodeURIComponent(originalName).replace(/['()*]/g, (char) =>
      `%${char.charCodeAt(0).toString(16).toUpperCase()}`,
    );
    const disposition = pdf ? "attachment" : "inline";
    const headers = {
      "Content-Type": attachment.type,
      "Content-Length": String(attachment.size),
      "Content-Disposition": `${disposition}; filename*=UTF-8''${filename}`,
      "X-Content-Type-Options": "nosniff",
      ...(pdf ? { "Cache-Control": "private, no-store" } : {}),
    };

    async function deliver(body: ReadableStream<Uint8Array> | Uint8Array<ArrayBuffer> | null) {
      if (pdf) {
        try {
          await connectDB();
          await PdfFormData.create({
            ...contact, documentId: id, fileId: file, filename: originalName,
            section: directory.split("-")[0],
          });
        } catch {
          if (body instanceof ReadableStream) await body.cancel();
          return new Response(null, { status: 503 });
        }
      }
      return new Response(body, { headers });
    }

    const bundledName = attachment.path?.match(/^\/([a-z-]+)\/([a-z0-9-]+\.pdf)$/);
    if (pdf && bundledName?.[1] === directory) {
      try {
        const handle = await open(join(process.cwd(), "assets", directory, bundledName[2]), "r");
        const stream = Readable.toWeb(handle.createReadStream()) as ReadableStream<Uint8Array>;
        return deliver(stream);
      } catch (error) {
        if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") {
          return new Response(null, { status: 404 });
        }
        throw error;
      }
    }

    if (!("data" in attachment) || !attachment.data) return new Response(null, { status: 404 });
    return deliver(request.method === "HEAD" ? null : Uint8Array.from(attachment.data));
  };
}
