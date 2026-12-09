import { requireAdmin } from "@/app/dashboard/case-studies/auth";
import AdvisoryForm from "../AdvisoryForm";

export default async function AddAdvisoryPage() {
  await requireAdmin();
  return <AdvisoryForm />;
}
