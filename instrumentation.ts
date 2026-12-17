export async function register() {
  // Only start on the live EC2 installation, never in staging, previews or dev.
  if (process.env.NEXT_RUNTIME === "nodejs" && process.env.NODE_ENV === "production"
    && process.cwd() === "/var/www/cohereconsultant") {
    const { startPdfDigest } = await import("./utils/modules/pdfDigest");
    startPdfDigest();
  }
}
