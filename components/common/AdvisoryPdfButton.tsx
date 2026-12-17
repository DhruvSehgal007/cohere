"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Download, X } from "lucide-react";
import { parsePdfForm } from "@/utils/pdfForm";

type Props = {
  url: string;
  title: string;
  className: string;
  children: ReactNode;
};

const fields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name", maxLength: 120 },
  { name: "organization", label: "Organization", type: "text", autoComplete: "organization", maxLength: 160 },
  { name: "email", label: "Email address", type: "email", autoComplete: "email", maxLength: 254 },
  { name: "mobile", label: "Mobile number", type: "tel", autoComplete: "tel", maxLength: 24 },
];

export default function AdvisoryPdfButton({ url, title, className, children }: Props) {
  const heading = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.stopPropagation();
    if (busy) return;
    const contact = parsePdfForm(Object.fromEntries(new FormData(event.currentTarget)));
    if (!contact) {
      setError("Check your name, organization, email and mobile number (7 to 15 digits).");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contact),
        redirect: "error",
      });
      if (!response.ok || response.headers.get("content-type") !== "application/pdf") {
        setError(response.status === 404 ? "This PDF is no longer available." : "Unable to download this PDF. Please try again.");
        return;
      }
      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = title;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      dialog.current?.close();
    } catch {
      setError("Download failed. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      {open && createPortal(
        <dialog
          ref={dialog}
          aria-labelledby={heading}
          onCancel={(event) => { if (busy) event.preventDefault(); }}
          onClose={() => { setOpen(false); setError(""); }}
          className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl bg-white p-6 text-[#0D1E1E] shadow-xl backdrop:bg-[#0D1E1E]/60 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 id={heading} className="font-avenir text-2xl font-bold">Download PDF</h2>
            <button type="button" aria-label="Close" disabled={busy} onClick={() => dialog.current?.close()} className="rounded-full p-2 hover:bg-teal-50">
              <X size={20} />
            </button>
          </div>
          <p className="mt-2 wrap-anywhere text-sm font-semibold text-[#286567]">{title}</p>
          <p className="mt-3 text-sm text-gray-600">All fields are required. We save your details with the PDF name and the date and time of your request.</p>
          <form onSubmit={submit} className="mt-5 space-y-4">
            {fields.map(({ label, ...field }) => (
              <label key={field.name} className="block text-sm font-semibold">
                {label}
                <input {...field} required disabled={busy} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-base font-normal focus:outline-2 focus:outline-[#286567]" />
              </label>
            ))}
            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
            <button type="submit" disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#286567] px-4 py-3 font-semibold text-white hover:bg-[#1c4447] disabled:opacity-60">
              <Download size={18} aria-hidden="true" />
              {busy ? "Preparing PDF…" : "Submit and download"}
            </button>
          </form>
        </dialog>,
        document.body,
      )}
    </>
  );
}
