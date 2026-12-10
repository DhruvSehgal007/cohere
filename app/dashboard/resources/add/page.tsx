import AdvisoryForm from "@/app/dashboard/advisories/AdvisoryForm";
import { requireAdmin } from "@/app/dashboard/case-studies/auth";

export default async function AddResourcePage() {
  await requireAdmin();
  return <AdvisoryForm section="resources" />;
}
