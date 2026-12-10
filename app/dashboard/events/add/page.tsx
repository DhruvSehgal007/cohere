import { redirect } from "next/navigation";

export default function LegacyEventsDashboard() {
  redirect("/dashboard/programmes/add");
}
