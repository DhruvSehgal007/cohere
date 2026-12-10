import { notFound } from "next/navigation";
import { requireAdmin } from "@/app/dashboard/case-studies/auth";
import { getProgramme } from "@/utils/modules/programmes";
import ProgrammeForm from "../../ProgrammeForm";

export default async function EditProgrammePage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const programme = await getProgramme((await params).id);
  if (!programme) notFound();
  return <ProgrammeForm programme={programme} />;
}
