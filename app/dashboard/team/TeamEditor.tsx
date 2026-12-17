"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { type TeamProfile } from "@/utils/team";

export default function TeamEditor({ members }: { members: TeamProfile[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState<TeamProfile | null>(null);
  const [adding, setAdding] = useState(false);
  const [busy, startTransition] = useTransition();
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");


  function open(member: TeamProfile | null) {
    setEditing(member);
    setAdding(!member);
    setNotice("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function save(method: "POST" | "PUT" | "DELETE", data: FormData, id?: string) {
    if (id) data.set("id", id);
    setNotice("");
    setError("");
    startTransition(async () => {
      try {
        const response = await fetch("/api/team", { method, body: data });
        if (!response.ok) {
          const result = await response.json().catch(() => null);
          throw new Error(result?.message || "Could not update the team.");
        }
        setEditing(null);
        setAdding(false);
        setNotice(method === "DELETE" ? "Member removed." : "Member saved.");
        router.refresh();
      } catch (cause) {
        setError(cause instanceof Error ? cause.message : "Unable to save.");
      }
    });
  }

  return (
    <div className="p-4 text-[#0d1e1e] sm:p-6 xl:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Our Team</h1>
        {!editing && !adding && <button disabled={busy} onClick={() => open(null)}
          className="rounded-lg bg-[#276f6d] px-5 py-3 text-white">Add member</button>}
      </div>
      <p className="my-4 text-gray-600">Changes appear on the Our Team page when saved.</p>
      {error && <p role="alert" className="mb-4 text-red-700">{error}</p>}
      {notice && <p role="status" className="mb-4 text-teal-800">{notice}</p>}
      {(editing || adding) && (
        <form key={editing?._id ?? "new"} className="mb-6 rounded-xl border border-gray-200 bg-white p-5"
          onSubmit={event => {
            event.preventDefault();
            save(editing ? "PUT" : "POST", new FormData(event.currentTarget), editing?._id);
          }}>
          <h2 className="mb-4 text-xl font-bold">{editing ? "Edit member" : "Add member"}</h2>
          <fieldset disabled={busy} className="grid gap-4 disabled:opacity-60 md:grid-cols-2">
            <label>Name
              <input name="name" required maxLength={120} defaultValue={editing?.name}
                className="mt-1 w-full rounded-lg border border-gray-300 p-3" />
            </label>
            <label>Role
              <input name="role" required maxLength={120} defaultValue={editing?.role}
                className="mt-1 w-full rounded-lg border border-gray-300 p-3" />
            </label>
            <label className="md:col-span-2">Biography
              <textarea name="bio" rows={5} maxLength={5000} defaultValue={editing?.bio}
                className="mt-1 w-full rounded-lg border border-gray-300 p-3" />
            </label>
            <p className="md:col-span-2 text-sm text-gray-600">
              PNG, JPEG or WebP, up to 4 MB combined. {editing && "Leave either field blank to keep that image."}
            </p>
            <PhotoInput name="cardImage" label="Card Image" src={editing?.cardImage}
              hint="Use a simple headshot for the profile card and circular thumbnails." />
            <PhotoInput name="portraitImage" label="Portrait Image" src={editing?.largeImage}
              hint="Use a tall portrait for the large central image. A transparent PNG works well." />
            <div className="flex gap-3 md:col-span-2">
              <button className="rounded-lg bg-[#276f6d] px-5 py-3 text-white">{busy ? "Saving..." : "Save member"}</button>
              <button type="button" className="rounded-lg border px-5 py-3"
                onClick={() => { setEditing(null); setAdding(false); setError(""); }}>Cancel</button>
            </div>
          </fieldset>
        </form>
      )}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {members.map(member => (
          <article key={member._id} className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="grid grid-cols-2 gap-2 text-center text-sm">
              <figure><Image src={member.cardImage} alt="" width={180} height={180} unoptimized
                className="h-36 w-full bg-gray-50 object-contain" /><figcaption>Card Image</figcaption></figure>
              <figure><Image src={member.largeImage} alt="" width={180} height={180} unoptimized
                className="h-36 w-full bg-teal-50 object-contain" /><figcaption>Portrait Image</figcaption></figure>
            </div>
            <h2 className="mt-4 text-lg font-bold">{member.name}</h2>
            <p>{member.role}</p>
            <div className="mt-4 flex gap-6">
              <button disabled={busy || adding || !!editing} className="text-teal-800 disabled:opacity-40"
                onClick={() => open(member)}>Edit</button>
              <button disabled={busy || adding || !!editing} className="text-red-700 disabled:opacity-40"
                onClick={() => {
                  if (window.confirm(`Remove ${member.name} from the team?`)) save("DELETE", new FormData(), member._id);
                }}>Remove</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function PhotoInput({ name, label, src, hint }: { name: string; label: string; src?: string; hint: string }) {
  const [preview, setPreview] = useState(src);
  return (
    <label className="min-w-0 rounded-lg border border-gray-200 p-4">
      <span className="font-bold">{label}</span>
      <span className="my-2 block text-sm text-gray-600">{hint}</span>
      {preview && <Image src={preview} alt={label} width={240} height={200} unoptimized
        className="mb-3 h-48 w-full bg-teal-50 object-contain" />}
      <input type="file" name={name} required={!src} accept="image/png,image/jpeg,image/webp"
        className="block w-full file:mr-3 file:rounded file:bg-teal-50 file:p-2"
        onChange={event => {
          const input = event.currentTarget;
          const file = input.files?.[0];
          if (!file) return setPreview(src);
          const reader = new FileReader();
          reader.onload = () => { if (input.files?.[0] === file) setPreview(String(reader.result)); };
          reader.readAsDataURL(file);
        }} />
    </label>
  );
}
