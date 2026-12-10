import Image from "next/image";
import eventBanner from "@/assets/images/Blogs/InnerBlog/bloginner.jpg";
import eventArtwork from "@/assets/images/Blogs/InnerBlog/upcomingevent1.png";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getProgramme, getProgrammes } from "@/utils/modules/programmes";
import { formatProgrammeDate, programmeEventPath, programmeToday } from "@/utils/programmes";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const programme = await getProgramme((await params).slug);
  return { title: programme ? `${programme.title} | Cohere Consultants` : "Events | Cohere Consultants" };
}

export default async function EventDetailPage({ params }: Props) {
  const { slug } = await params;
  const programme = await getProgramme(slug);
  if (!programme) notFound();
  if (slug !== programme.slug) redirect(programmeEventPath(programme));

  const otherEvents = (await getProgrammes()).filter((event) => event.id !== programme.id);
  const today = programmeToday();
  const upcomingEvents = otherEvents.filter((event) => event.date >= today);
  const relatedEvents = upcomingEvents.length ? upcomingEvents.slice(0, 3) : otherEvents.slice(-3).reverse();
  const relatedHeading = upcomingEvents.length ? "Upcoming Events" : "More Events";

  return (
    <article className="min-h-screen bg-white pb-16 pt-24 sm:pt-32 md:pb-24 lg:pt-40">
      <div className="container-custom">
        <Link href="/events" className="mb-6 inline-block font-semibold text-[#286567] hover:underline">
          Back to Events
        </Link>
        <div className="relative w-full h-[260px] sm:h-[380px] md:h-[480px] lg:h-[560px] rounded-[20px] sm:rounded-[28px] overflow-hidden shadow-sm mb-8">
          <Image
            src={eventBanner}
            alt=""
            fill
            sizes="100vw"
            preload
            className="object-cover object-center"
          />
        </div>
        <span className="mb-4 block font-semibold text-[#286567]">{programme.category}</span>
        <h1 className="mb-6 font-avenir text-[32px] font-bold leading-tight text-[#0D1E1E] sm:text-[36px] lg:text-[40px]">
          {programme.title}
        </h1>
        <p className="mb-5 font-nunito-sans text-[#286567]">
          <time dateTime={programme.date}>{formatProgrammeDate(programme.date)}</time>
          {[programme.location, programme.format].filter(Boolean).map((detail, index) => (
            <span key={index}> · {detail}</span>
          ))}
        </p>
        {programme.description && (
          <p className="whitespace-pre-line font-nunito-sans leading-relaxed text-[#5B5B5B] lg:text-lg">
            {programme.description}
          </p>
        )}
        {programme.audience && <p className="mt-5 font-nunito-sans text-[#5B5B5B]">For {programme.audience}</p>}
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/contact-us#enquiryform" className="inline-flex items-center rounded-lg bg-[#286567] px-5 py-3 font-semibold text-white hover:bg-[#1c4447]">
            Enquire about this event
          </Link>
          {programme.bookingUrl && (
            <a href={programme.bookingUrl} className="inline-flex items-center rounded-lg border border-[#286567] px-5 py-3 font-semibold text-[#286567] hover:bg-[#eaf4f3]">
              Book your seat
            </a>
          )}
        </div>
        {relatedEvents.length > 0 && (
          <section className="mt-16 sm:mt-20 md:mt-24">
            <h2 className="text-[32px] sm:text-[36px] md:text-[40px] font-avenir font-bold text-[#0D1E1E] leading-[1.22] md:leading-[49px] mb-6 md:mb-8">
              {relatedHeading}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
              {relatedEvents.map((event) => (
                <Link
                  key={event.id}
                  href={programmeEventPath(event)}
                  className="group relative flex flex-col justify-between h-[240px] sm:h-[280px] lg:h-[320px] rounded-[16px] sm:rounded-[20px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 bg-white"
                >
                  {/* Card Background Image */}
                  <div className="absolute inset-0 z-0">
                    <Image
                      src={eventArtwork}
                      alt=""
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 767px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </div>

                  <div className="relative z-10 p-4 flex-1" />

                  {/* Bottom Pill Badge / Button */}
                  <div className="relative z-10 p-3 sm:p-4">
                    <div
                      className="w-full text-center py-2.5 sm:py-3 px-3 rounded-[10px] text-white text-[14px] sm:text-[16px] font-avenir font-bold shadow-md transition-all duration-300 group-hover:shadow-lg"
                      style={{
                        background:
                          "linear-gradient(90deg, #1C4447 0%, #295F63 50%, #1C4447 100%)",
                      }}
                    >
                      {event.title}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
