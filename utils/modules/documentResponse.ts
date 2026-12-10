import { open } from "node:fs/promises";
import { join } from "node:path";
import { Readable } from "node:stream";
import type { getAdvisoryFile } from "@/utils/modules/advisories";

type FileParams = { params: Promise<{ id: string; file: string }> };

export function createDocumentResponse(
  lookup: typeof getAdvisoryFile,
  directory: "advisory-documents" | "resource-documents" | "judgment-documents",
  downloadPdf = false,
) {
  return async function serve(request: Request, { params }: FileParams) {
    const { id, file } = await params;
    if (!/^[a-z0-9-]{1,150}$/.test(id) || !/^[a-z0-9-]{1,40}$/.test(file)) {
      return new Response(null, { status: 404 });
    }
    const attachment = await lookup(id, file);
    if (!attachment) return new Response(null, { status: 404 });

    const filename = encodeURIComponent(attachment.name).replace(/['()*]/g, (char) =>
      `%${char.charCodeAt(0).toString(16).toUpperCase()}`,
    );
    const disposition = downloadPdf && attachment.type === "application/pdf" ? "attachment" : "inline";
    const headers = {
      "Content-Type": attachment.type,
      "Content-Length": String(attachment.size),
      "Content-Disposition": `${disposition}; filename*=UTF-8''${filename}`,
      "X-Content-Type-Options": "nosniff",
    };

    const bundledName = attachment.path?.match(/^\/([a-z-]+)\/([a-z0-9-]+\.pdf)$/);
    if (bundledName?.[1] === directory) {
      try {
        const handle = await open(join(process.cwd(), "assets", directory, bundledName[2]), "r");
        if (request.method === "HEAD") {
          await handle.close();
          return new Response(null, { headers });
        }
        const stream = Readable.toWeb(handle.createReadStream()) as ReadableStream<Uint8Array>;
        return new Response(stream, { headers });
      } catch (error) {
        if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") {
          return new Response(null, { status: 404 });
        }
        throw error;
      }
    }

    if (!("data" in attachment) || !attachment.data) return new Response(null, { status: 404 });
    return new Response(request.method === "HEAD" ? null : Uint8Array.from(attachment.data), { headers });
  };
}
