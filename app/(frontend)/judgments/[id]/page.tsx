import { notFound } from "next/navigation";
import PdfDocumentDetail from "@/components/common/PdfDocumentDetail";
import { getJudgment } from "@/utils/modules/advisories";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const entry = await getJudgment((await params).id);
  return { title: entry ? `${entry.title} | Cohere Consultants` : "Judgments | Cohere Consultants" };
}

export default async function JudgmentPage({ params }: Props) {
  const entry = await getJudgment((await params).id);
  if (!entry) notFound();
  return <PdfDocumentDetail entry={entry} section="judgments" />;
}
