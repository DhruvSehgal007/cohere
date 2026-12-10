import DocumentCards from "@/components/common/DocumentCards";
import { advisoryFileUrl } from "@/utils/advisories";
import { getAdvisories } from "@/utils/modules/advisories";

export const dynamic = "force-dynamic";
export const metadata = { title: "Advisories | Cohere Consultants" };

export default async function AdvisoriesPage() {
  const entries = await getAdvisories();
  return <DocumentCards entries={entries} heading="Advisories" basePath="/advisories" fileUrl={advisoryFileUrl} emptyMessage="No advisories have been published yet." />;
}
