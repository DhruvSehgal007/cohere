"use client";

import { useEffect, useState, type FormEvent } from "react";

export default function ExpertisePostForm() {
  const [url, setUrl] = useState("");
  const [savedUrl, setSavedUrl] = useState("");
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/social-feed/expertise", { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Unable to load the current post.");
        const data = await response.json();
        if (!controller.signal.aborted) {
          setUrl(data.href);
          setSavedUrl(data.href);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setError("Unable to load the current post.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setBusy(false);
      });
    return () => controller.abort();
  }, []);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const response = await fetch("/api/social-feed/expertise", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setUrl(data.href);
      setSavedUrl(data.href);
      setMessage("The Experts LinkedIn post was updated.");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unable to save the post.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} className="mb-6 rounded-[16px] border border-gray-200 bg-white p-4 sm:p-5">
      <h2 className="text-lg font-bold text-[#0d1e1e]">Experts LinkedIn post</h2>
      <p className="mt-1 text-sm text-gray-600">Choose the public LinkedIn post shown in Hear from our Experts.</p>
      <label htmlFor="expertise-post-url" className="mt-4 block text-sm font-semibold text-[#0d1e1e]">LinkedIn post URL</label>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <input id="expertise-post-url" type="url" required maxLength={2048} value={url}
          onChange={(event) => { setUrl(event.target.value); setMessage(""); }}
          placeholder="https://www.linkedin.com/posts/..." disabled={busy}
          className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm" />
        <button type="submit" disabled={busy || url.trim() === savedUrl}
          className="rounded-lg bg-[#439897] px-5 py-2 text-sm font-semibold text-white disabled:opacity-50">
          Save post
        </button>
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
      {message && <p role="status" className="mt-2 text-sm text-teal-800">{message}</p>}
    </form>
  );
}
