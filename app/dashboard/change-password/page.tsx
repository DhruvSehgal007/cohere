"use client";

import { useRef, useState, type FormEvent } from "react";

const fields = [
  { name: "currentPassword", label: "Current password", type: "password", autoComplete: "current-password", required: true },
  { name: "username", label: "New username", type: "text", autoComplete: "username" },
  { name: "email", label: "New sign-in email", type: "email", autoComplete: "username", maxLength: 254 },
  { name: "password", label: "New password", type: "password", autoComplete: "new-password", minLength: 8, maxLength: 72 },
  { name: "confirmPassword", label: "Confirm new password", type: "password", autoComplete: "new-password", maxLength: 72 },
];

export default function ChangePasswordPage() {
  const submitting = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [creating, setCreating] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    setError("");
    setMessage("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const password = data.get("password");
    if (password !== data.get("confirmPassword")) {
      setError("The new passwords do not match.");
      return;
    }

    submitting.current = true;
    setBusy(true);
    try {
      const response = await fetch("/api/auth/credentials", {
        method: creating ? "POST" : "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword: data.get("currentPassword"), email: data.get("email"), username: data.get("username"), password }),
      });
      if (!response.ok) {
        const result = await response.json();
        setError(result.message);
        return;
      }
      if (creating) {
        form.reset();
        setMessage("Admin account created. They can now sign in with their username or email.");
        return;
      }
      window.location.replace("/login");
    } catch {
      setError("Unable to update credentials right now. Try again.");
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }

  return (
    <section className="p-4 sm:p-8">
      <div className="max-w-xl rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold text-[#0d1e1e]">{creating ? "Add admin" : "Change Password"}</h1>
          <button type="button" disabled={busy} className="text-sm font-semibold text-[#2c6968] underline"
            onClick={() => { setCreating(!creating); setError(""); setMessage(""); }}>
            {creating ? "Back to Change Password" : "Add admin"}
          </button>
        </div>
        <p className="mt-2 text-sm text-gray-600">
          {creating
            ? "Enter your current password to authorize a separate admin account."
            : "Update your username, sign-in email, or password. Leave any new field blank to keep its current value. You’ll sign in again after saving."}
        </p>
        <form key={String(creating)} onSubmit={submit} className="mt-6 space-y-4" aria-busy={busy}>
          {fields.map(({ name, label, ...input }) => (
            <div key={name}>
              <label htmlFor={name} className="mb-1.5 block text-sm font-semibold text-[#0d1e1e]">{label}</label>
              <input {...input} required={creating || input.required} id={name} name={name} disabled={busy}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-[#439897] focus:outline-none focus:ring-1 focus:ring-[#439897]" />
            </div>
          ))}
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          {message && <p role="status" className="text-sm text-[#2c6968]">{message}</p>}
          <button type="submit" disabled={busy}
            className="rounded-lg bg-[#367f7e] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2c6968] disabled:opacity-60">
            {busy ? "Saving…" : creating ? "Create admin" : "Save credentials"}
          </button>
        </form>
      </div>
    </section>
  );
}
