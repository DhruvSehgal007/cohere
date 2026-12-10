import AdvisoryForm from "@/app/dashboard/advisories/AdvisoryForm";
import { requireAdmin } from "@/app/dashboard/case-studies/auth";

export default async function AddJudgmentPage() {
  await requireAdmin();
  return <AdvisoryForm section="judgments" />;
}
