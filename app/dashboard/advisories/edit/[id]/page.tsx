import { notFound } from "next/navigation";
import { requireAdmin } from "@/app/dashboard/case-studies/auth";
import { getAdvisory } from "@/utils/modules/advisories";
import AdvisoryForm from "../../AdvisoryForm";

export default async function EditAdvisoryPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const entry = await getAdvisory(id);
  if (!entry) notFound();
  return <AdvisoryForm entry={entry} />;
}
