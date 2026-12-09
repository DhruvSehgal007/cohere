import { getAdvisoryFile } from "@/utils/modules/advisories";

export async function GET(request: Request, { params }: { params: Promise<{ id: string; file: string }> }) {
  const { id, file } = await params;
  if (!/^[a-z0-9-]{1,150}$/.test(id) || !/^[a-z0-9-]{1,40}$/.test(file)) {
    return new Response(null, { status: 404 });
  }
  const attachment = await getAdvisoryFile(id, file);
  if (!attachment) return new Response(null, { status: 404 });
  if (attachment.path) return Response.redirect(new URL(attachment.path, request.url));
  if (!("data" in attachment) || !attachment.data) return new Response(null, { status: 404 });

  const filename = encodeURIComponent(attachment.name).replace(/['()*]/g, (char) =>
    `%${char.charCodeAt(0).toString(16).toUpperCase()}`,
  );
  const disposition = attachment.type === "application/pdf" ? "attachment" : "inline";
  return new Response(Uint8Array.from(attachment.data), {
    headers: {
      "Content-Type": attachment.type,
      "Content-Disposition": `${disposition}; filename*=UTF-8''${filename}`,
      "X-Content-Type-Options": "nosniff",
    },
  });
}
