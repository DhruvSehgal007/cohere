import { getTeam } from "@/utils/models/TeamMember";
import TeamEditor from "./TeamEditor";

export const dynamic = "force-dynamic";

export default async function TeamPage() {
  return <TeamEditor members={await getTeam()} />;
}
