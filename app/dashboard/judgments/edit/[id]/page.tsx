import { notFound } from "next/navigation";
import AdvisoryForm from "@/app/dashboard/advisories/AdvisoryForm";
import { requireAdmin } from "@/app/dashboard/case-studies/auth";
import { getJudgment } from "@/utils/modules/advisories";

export default async function EditJudgmentPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const entry = await getJudgment((await params).id);
  if (!entry) notFound();
  return <AdvisoryForm entry={entry} section="judgments" />;
}
