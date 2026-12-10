import { requireAdmin } from "@/app/dashboard/case-studies/auth";
import { getProgrammes } from "@/utils/modules/programmes";
import ProgrammesTable from "./ProgrammesTable";

export default async function ProgrammesDashboard() {
  await requireAdmin();
  return <ProgrammesTable programmes={await getProgrammes()} />;
}
