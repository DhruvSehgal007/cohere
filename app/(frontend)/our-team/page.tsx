import { OurTeam } from "@/components/sections/OurTeam/OurTeam";
import { getTeam } from "@/utils/models/TeamMember";
import { experts } from "@/utils/teamDefaults";

export const dynamic = "force-dynamic";

export default async function OurTeamPage() {
  const members = await getTeam().catch(error => {
    console.error("Unable to load team", error);
    return experts;
  });
  return <OurTeam key={members.length} experts={members} />;
}
