import DocumentCards from "@/components/common/DocumentCards";
import { documentFileUrl } from "@/utils/documentSections";
import { getJudgments } from "@/utils/modules/advisories";

export const dynamic = "force-dynamic";
export const metadata = { title: "Judgments | Cohere Consultants" };

export default async function JudgmentsPage() {
  const entries = await getJudgments();
  return (
    <DocumentCards
      entries={entries}
      heading="Judgments"
      basePath="/judgments"
      fileUrl={(id, file) => documentFileUrl("judgments", id, file)}
      emptyMessage="No judgments have been published yet."
    />
  );
}
