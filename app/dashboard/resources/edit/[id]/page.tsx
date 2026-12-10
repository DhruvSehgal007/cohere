import { notFound } from "next/navigation";
import AdvisoryForm from "@/app/dashboard/advisories/AdvisoryForm";
import { requireAdmin } from "@/app/dashboard/case-studies/auth";
import { getResource } from "@/utils/modules/advisories";

export default async function EditResourcePage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const entry = await getResource((await params).id);
  if (!entry) notFound();
  return <AdvisoryForm entry={entry} section="resources" />;
}
