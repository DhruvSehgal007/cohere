import UpperSection from "@/components/sections/Calender/uppersection";
import UpcomingEvents from "@/components/sections/Calender/UpcomingEvents";
import PastEvents from "@/components/sections/Calender/Pastevents";
import Upcomingprogram from "@/components/sections/Calender/Upcomingprogram";
import Featuredprogram from "@/components/sections/Calender/Featuredprogram";
import Programmes from "@/components/sections/Calender/Programmes";
import { getProgrammes } from "@/utils/modules/programmes";
import { programmeToday } from "@/utils/programmes";

export const dynamic = "force-dynamic";

export default async function CalenderPage() {
  const programmes = await getProgrammes().catch((error: unknown) => {
    console.error("Load programme calendar", error);
    return null;
  });
  const today = programmeToday();
  const upcomingEvents = programmes?.filter((programme) => programme.date >= today).slice(0, 4) ?? [];
  const pastEvents = programmes?.filter((programme) => programme.date < today).reverse() ?? [];
  const upcoming = upcomingEvents[0];
  return (
    <>
      <UpperSection />
      <Upcomingprogram programme={upcoming} unavailable={programmes === null} />
      <Programmes programmes={programmes ?? []} initialDate={upcoming?.date ?? today} unavailable={programmes === null} />
      {upcomingEvents.length > 0 && <UpcomingEvents programmes={upcomingEvents} />}
      <Featuredprogram />
      {pastEvents.length > 0 && <PastEvents programmes={pastEvents} />}
    </>
  );
}
