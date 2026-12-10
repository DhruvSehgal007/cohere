import DocumentCards from "@/components/common/DocumentCards";
import { resourceFileUrl } from "@/utils/advisories";
import { getResources } from "@/utils/modules/advisories";

export const dynamic = "force-dynamic";
export const metadata = { title: "Resources | Cohere Consultants" };

export default async function DownloadableResourcesPage() {
  const entries = await getResources();
  return <DocumentCards entries={entries} heading="Resources" basePath="/resources/downloadable" fileUrl={resourceFileUrl} emptyMessage="No resources have been published yet." />;
}
