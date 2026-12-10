import { getAdvisories } from "@/utils/modules/advisories";
import { requireAdmin } from "@/app/dashboard/case-studies/auth";
import DocumentTable from "./DocumentTable";

export const dynamic = "force-dynamic";

export default async function AdvisoriesDashboard() {
  await requireAdmin();
  return <DocumentTable entries={await getAdvisories()} />;
}
