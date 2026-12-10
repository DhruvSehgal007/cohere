import DocumentTable from "@/app/dashboard/advisories/DocumentTable";
import { requireAdmin } from "@/app/dashboard/case-studies/auth";
import { getJudgments } from "@/utils/modules/advisories";

export const dynamic = "force-dynamic";

export default async function JudgmentsDashboard() {
  await requireAdmin();
  return <DocumentTable entries={await getJudgments()} section="judgments" />;
}
