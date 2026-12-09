import { notFound } from "next/navigation";
import { getCaseStudies } from "@/utils/modules/caseStudies";
import { requireAdmin } from "../../auth";
import CaseStudyForm from "../../CaseStudyForm";

export default async function EditCaseStudyPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const entry = (await getCaseStudies()).find((item) => item.id === id);
  if (!entry) notFound();
  return <CaseStudyForm entry={entry} />;
}
