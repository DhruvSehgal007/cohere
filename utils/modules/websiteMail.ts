import nodemailer from "nodemailer";

export const websiteMailbox = "info@cohereconsultants.com";

export function createWebsiteTransport() {
  const pass = process.env.ZOHO_APP_PASSWORD?.trim();
  if (!pass) throw new Error("Zoho app password is missing.");
  return nodemailer.createTransport({
    host: "smtppro.zoho.in",
    port: 465,
    secure: true,
    auth: { user: websiteMailbox, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  });
}
