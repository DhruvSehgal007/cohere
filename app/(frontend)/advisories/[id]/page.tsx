import { notFound } from "next/navigation";
import PdfDocumentDetail from "@/components/common/PdfDocumentDetail";
import { getAdvisory } from "@/utils/modules/advisories";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const advisory = await getAdvisory(id);
  return { title: advisory ? `${advisory.title} | Cohere Consultants` : "Advisory | Cohere Consultants" };
}

export default async function AdvisoryPage({ params }: Props) {
  const { id } = await params;
  const advisory = await getAdvisory(id);
  if (!advisory) notFound();

  return <PdfDocumentDetail entry={advisory} section="advisories" />;
}
