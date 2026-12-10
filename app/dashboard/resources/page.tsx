import DocumentTable from "@/app/dashboard/advisories/DocumentTable";
import { requireAdmin } from "@/app/dashboard/case-studies/auth";
import { getResources } from "@/utils/modules/advisories";

export const dynamic = "force-dynamic";

export default async function ResourcesDashboard() {
  await requireAdmin();
  return <DocumentTable entries={await getResources()} section="resources" />;
}
