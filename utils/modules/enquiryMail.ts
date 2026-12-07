import nodemailer from "nodemailer";
import { enquiryFields, enquiryFieldNames, enquiryOptions, type EnquiryInput } from "@/utils/enquiries";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderEnquiryEmail(rows: { label: string; value: string }[]) {
  const tableRows = rows.map(({ label, value }, index) => `
    <tr style="background-color:${index % 2 === 0 ? "#f0f7f6" : "#ffffff"};">
      <th scope="row" width="34%" align="left" valign="top" style="padding:12px;border-bottom:1px solid #dcebe9;color:#195d60;font-weight:700;">
        ${escapeHtml(label)}
      </th>
      <td valign="top" style="padding:12px;border-bottom:1px solid #dcebe9;color:#1b3d3c;overflow-wrap:anywhere;word-wrap:break-word;">
        ${escapeHtml(value).replace(/\r\n?|\n/g, "<br>")}
      </td>
    </tr>`).join("");

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;background-color:#edf5f4;font-family:Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#edf5f4;">
      <tr><td align="center" style="padding:24px 12px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background-color:#ffffff;border:1px solid #dcebe9;">
          <tr><td style="padding:24px;background-color:#1b3d3c;color:#ffffff;border-top:5px solid #439897;">
            <p style="margin:0 0 8px;color:#d2ebe8;font-size:14px;">Cohere Consultants</p>
            <h1 style="margin:0;font-size:24px;line-height:1.25;">New website enquiry</h1>
          </td></tr>
          <tr><td style="padding:20px;">
            <table aria-label="Enquiry details" width="100%" cellspacing="0" cellpadding="0" style="table-layout:fixed;border-collapse:collapse;font-size:14px;line-height:1.5;">
              <tbody>${tableRows}</tbody>
            </table>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`;
}

export async function sendEnquiryEmail(id: string, enquiry: EnquiryInput) {
  const user = process.env.ENQUIRY_SMTP_USER?.trim();
  const pass = process.env.ENQUIRY_SMTP_APP_PASSWORD?.replace(/\s/g, "");
  if (!user || !pass) throw new Error("Enquiry SMTP credentials are missing.");

  const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  });

  const type = enquiryOptions.find((option) => option.value === enquiry.enquiryType)?.label ?? enquiry.enquiryType;
  const rows = [
    ...enquiryFieldNames.map((field) => ({
      label: enquiryFields[field].label,
      value: field === "enquiryType" ? type : enquiry[field],
    })),
    { label: "Enquiry reference", value: id },
  ];
  await transport.sendMail({
    from: { name: "Cohere Website", address: user },
    to: process.env.ENQUIRY_EMAIL_TO?.trim() || "Sehgaldhruv422001@gmail.com",
    replyTo: enquiry.email,
    subject: `New website enquiry: ${type}`,
    text: rows.map(({ label, value }) => `${label}: ${value}`).join("\n\n"),
    html: renderEnquiryEmail(rows),
  });
}
