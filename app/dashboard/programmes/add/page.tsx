import { requireAdmin } from "@/app/dashboard/case-studies/auth";
import ProgrammeForm from "../ProgrammeForm";

export default async function AddProgrammePage() {
  await requireAdmin();
  return <ProgrammeForm />;
}
