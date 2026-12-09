import { requireAdmin } from "../auth";
import CaseStudyForm from "../CaseStudyForm";

export default async function AddCaseStudyPage() {
  await requireAdmin();
  return <CaseStudyForm />;
}
