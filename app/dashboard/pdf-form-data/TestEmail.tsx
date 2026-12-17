"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";

export default function TestEmail({ send }: { send: () => Promise<string> }) {
  const router = useRouter();
  const [message, action, pending] = useActionState(async () => {
    try {
      return await send();
    } catch {
      return "Could not confirm the test result. Refresh before trying again.";
    }
  }, "");

  return (
    <form action={action} className="mt-4 flex flex-wrap items-center gap-3 text-sm">
      <button type="submit" disabled={pending}
        className="rounded-lg bg-[#286567] px-4 py-2.5 font-semibold text-white hover:bg-[#1c4447] disabled:opacity-60">
        {pending ? "Sending…" : "Send Test Email"}
      </button>
      <button type="button" disabled={pending} onClick={() => router.refresh()}
        className="rounded-lg border border-gray-200 px-4 py-2.5 hover:bg-gray-50">Refresh status</button>
      <span role="status">{pending ? "" : message}</span>
    </form>
  );
}
