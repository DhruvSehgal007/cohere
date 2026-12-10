
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Righticon from "@/assets/images/homepage/Right-icon.svg";
import Lefticon from "@/assets/images/homepage/Left-icon.svg";
import whitequote from "@/assets/images/homepage/white-quote.svg";
import blackquote from "@/assets/images/homepage/black-quote.svg";

import { defaultRating, starRatings, type TestimonialFields } from "@/utils/testimonialDefaults";

const GAP = 24;
const REPEATS = 9;

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<TestimonialFields[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/testimonials", { cache: "no-store", signal: controller.signal })
      .then(async (response) => {
        if (response.ok) {
          const data = await response.json();
          if (!controller.signal.aborted) setTestimonials(data.testimonials);
        }
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) console.error("Unable to load testimonials:", error);
      });
    return () => controller.abort();
  }, []);

  if (testimonials.length === 0) return null;
  return <TestimonialsCarousel key={testimonials.length} testimonials={testimonials} />;
}

function TestimonialsCarousel({ testimonials }: { testimonials: TestimonialFields[] }) {
  const count = testimonials.length;
  const start = Math.floor(REPEATS / 2) * count;
  const loop = Array.from({ length: REPEATS }, () => testimonials).flat();
  const [position, setPosition] = useState(start);

  const trackRef = useRef<HTMLDivElement>(null);

  const resetTimeout = useRef<ReturnType<
    typeof setTimeout
  > | null>(null);

  const stepRef = useRef(0);

  const positionRef = useRef(position);

  // ================= MEASURE CARD WIDTH =================
  const measureStep = () => {
    const track = trackRef.current;

    if (!track || !track.children[0]) return;

    const cardEl = track.children[0] as HTMLElement;

    stepRef.current =
      cardEl.getBoundingClientRect().width + GAP;
  };

  // ================= SLIDER TRANSFORM =================
  const applyTransform = useCallback((
    pos: number,
    animate: boolean
  ) => {
    const el = trackRef.current;

    if (!el) return;

    const offset = (pos - 1) * stepRef.current;

    el.style.transition = animate
      ? "transform 700ms ease"
      : "none";

    el.style.transform = `translate3d(${-offset}px,0,0)`;
  }, []);

  // ================= SLIDE NAVIGATION =================
  const goTo = useCallback((nextPosition: number) => {
    if (nextPosition < 1 || nextPosition > (REPEATS - 1) * count - 1) {
      const current = start + (((positionRef.current - start) % count) + count) % count;
      nextPosition = current + (nextPosition - positionRef.current);
      applyTransform(current, false);
      // Commit the reset before starting the next slide transition.
      trackRef.current?.getBoundingClientRect();
    }
    positionRef.current = nextPosition;
    setPosition(nextPosition);

    applyTransform(nextPosition, true);

    if (resetTimeout.current) {
      clearTimeout(resetTimeout.current);
    }

    resetTimeout.current = setTimeout(() => {
      const p = positionRef.current;

      if (Math.abs(p - start) < count) return;

      const safe =
        start + (((p - start) % count) + count) % count;

      positionRef.current = safe;
      setPosition(safe);
      applyTransform(safe, false);
    }, 720);
  }, [applyTransform, count, start]);

  // ================= INITIALIZE SLIDER =================
  useEffect(() => {
    measureStep();
    applyTransform(start, false);

    const onResize = () => {
      measureStep();
      applyTransform(positionRef.current, false);
    };

    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);

      if (resetTimeout.current) {
        clearTimeout(resetTimeout.current);
      }
    };
  }, [applyTransform, start]);

  // ================= AUTO SLIDE =================
  useEffect(() => {
    const id = setInterval(() => {
      goTo(positionRef.current + 1);
    }, 4000);

    return () => clearInterval(id);
  }, [goTo]);

  const activeIndex =
    (((position - start) % count) + count) % count;

  return (
    <section className="w-full bg-white pb-16 sm:pb-16 md:pb-24 lg:pb-24">
      <div className="container-custom px-4 sm:px-6">

        {/* ================= HEADER ================= */}
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">

          <div className="w-full md:w-1/2">
            <div className="inline-flex items-center rounded-tr-[8px] rounded-br-[8px] bg-[#439897] px-3 py-1.5">
              <span className="font-avenir text-[12px] uppercase tracking-[0.2px] text-white sm:text-[14px]">
                TESTIMONIALS
              </span>
            </div>

            <h2
              className="
                mt-3
                w-full
                font-avenir
                text-[32px]
                font-extrabold
                leading-[1.15]
                text-[#101C1C]
                sm:text-[36px]
                md:mt-4
                md:text-[40px]
                lg:max-w-[590px]
              "
            >
              What Clients Say About Us?
            </h2>
          </div>

          <p
            className="
              w-full
              font-nunito-sans
              text-[16px]
              leading-6
              text-[#5B5B5B]
              sm:leading-7
              md:w-1/2
              md:text-right
              lg:max-w-[500px]
              lg:text-[18px]
            "
          >
            Discover what our clients say about the impact
            of our expertise, support, and practical solutions.
          </p>
        </div>

        {/* ================= SLIDER ================= */}
        <div className="relative w-full overflow-hidden pt-8">

          <div
            ref={trackRef}
            className="flex items-stretch gap-6"
          >
            {loop.map((t, i) => {
              // The first visible card is position - 1 on mobile/tablet.
              // On desktop, highlight the second (center) visible card.
              const isMobileActive = i === position - 1;
              const isDesktopActive = i === position;
              const rating = t.rating ?? defaultRating;

              return (
                <div
                  key={i}
                  className={`
                    relative
                    flex
                    h-[380px]
                    w-full
                    shrink-0
                    flex-col
                    rounded-[36px]
                    px-6
                    pb-8
                    pt-10
                    transition-colors
                    duration-500

                    sm:h-[380px]
                    sm:px-8

                    min-[600px]:w-[calc(50%-12px)]

                    md:h-[470px]

                    min-[1024px]:w-[calc((100%-48px)/3)]

                    lg:h-[440px]

                    xl:h-[420px]

                    ${
                      isMobileActive
                        ? "bg-[#439897] text-white shadow-2xl"
                        : "bg-white text-[#0D1E1E] shadow-md"
                    }
                    ${
                      isDesktopActive
                        ? "lg:bg-[#439897] lg:text-white lg:shadow-2xl"
                        : "lg:bg-white lg:text-[#0D1E1E] lg:shadow-md"
                    }
                  `}
                >

                  {/* ================= QUOTE ICON ================= */}
                  <div className="absolute -top-10 left-4 h-20 w-20 pointer-events-none">
                    {/* Mobile / tablet: first visible card is active */}
                    <Image
                      src={isMobileActive ? whitequote : blackquote}
                      alt=""
                      fill
                      aria-hidden="true"
                      className={`object-contain lg:hidden ${
                        isMobileActive
                          ? "drop-shadow-[6px_9px_7px_rgba(27,61,60,0.28)]"
                          : ""
                      }`}
                    />

                    {/* Desktop: center card is active */}
                    <Image
                      src={isDesktopActive ? whitequote : blackquote}
                      alt=""
                      fill
                      aria-hidden="true"
                      className={`hidden object-contain lg:block ${
                        isDesktopActive
                          ? "drop-shadow-[6px_9px_7px_rgba(27,61,60,0.28)]"
                          : ""
                      }`}
                    />
                  </div>

                  {/* ================= STARS ================= */}
                  <div
                    className="
                      mb-5
                      flex
                      shrink-0
                      items-center
                      gap-[3px]
                      text-[28px]
                      leading-none
                      text-[#FFB800]

                      sm:text-[34px]
                    "
                    role="img"
                    aria-label={`${rating} out of 5 stars`}
                  >
                    {starRatings.map((star) => (
                      <span key={star} aria-hidden="true">{star <= rating ? "★" : "☆"}</span>
                    ))}
                  </div>

                  {/* ================= TESTIMONIAL TEXT ================= */}
                  <p
                    className={`
                      line-clamp-6
                      min-h-0
                      wrap-anywhere
                      font-nunito-sans
                      text-[16px]
                      font-normal
                      leading-[1.7]

                      md:text-[17px]
                      md:line-clamp-8
                      lg:text-[16px]
                      lg:line-clamp-7
                      xl:text-[18px]
                      xl:line-clamp-6

                      ${
                        isMobileActive
                          ? "text-white"
                          : "text-neutral-700"
                      }
                      ${
                        isDesktopActive
                          ? "lg:text-white"
                          : "lg:text-neutral-700"
                      }
                    `}
                  >
                    &quot;{t.quote}&quot;
                  </p>

                  {/* ================= BOTTOM CONTENT ================= */}
                  {/* mt-auto keeps divider and name aligned */}
                  <div className="mt-auto shrink-0 pt-0">

                    {/* DIVIDER */}
                    <div
                      className={`
                        mb-2
                        h-[2px]
                        w-full
                        bg-[#B4D6D5]
                        ${
                          isMobileActive
                            ? "bg-[#B4D6D5]"
                            : "bg-neutral-200"
                        }
                        ${
                          isDesktopActive
                            ? "lg:bg-[#B4D6D5]"
                            : "lg:bg-neutral-200"
                        }
                      `}
                    />

                    {/* CLIENT NAME */}
                    <div
                      className={`
                        font-markaziBold
                        text-[20px]
                        text-[#1A243F]
                        font-bold
                        tracking-wide
                        sm:text-[24px]

                         ${
                          isMobileActive
                            ? "text-white"
                            : "text-neutral-500"
                        }
                        ${
                          isDesktopActive
                            ? "lg:text-white"
                            : "lg:text-neutral-500"
                        }
                      `}
                    >
                      {t.name}
                    </div>

                    {/* CLIENT ROLE */}
                    <div
                      className={`
                        font-nunito-sans
                        text-[14px]
                        sm:text-[15px]
                        text-[#1B3D3C]

                        ${
                          isMobileActive
                            ? "text-white/80"
                            : "text-neutral-500"
                        }
                        ${
                          isDesktopActive
                            ? "lg:text-white/80"
                            : "lg:text-neutral-500"
                        }
                      `}
                    >
                      {t.role}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* ================= SLIDER DOTS ================= */}
          
{/* ================= SLIDER ARROWS + DOTS ================= */}

{/* ================= SLIDER ARROWS + DOTS ================= */}
<div className="mt-10 sm:mt-10 md:mt-12 flex items-center justify-center sm:justify-center md:justify-end gap-2">

  {/* LEFT ARROW */}
  <button
    type="button"
    onClick={() => goTo(positionRef.current - 1)}
    aria-label="Previous testimonial"
    className="flex h-[30px] w-[30px] sm:h-[30px] sm:w-[30px] md:h-[40px] md:w-[40px] shrink-0 items-center justify-center"
  >
    <Image
      src={Lefticon}
      alt="Previous"
      width={32}
      height={32}
      className="h-full w-full object-contain"
    />
  </button>

  {/* DOTS */}
  <div className="flex min-w-0 flex-wrap items-center justify-center gap-1">
    {testimonials.map((_, i) => (
      <button
        key={i}
        type="button"
        onClick={() => goTo(start + i)}
        aria-label={`Go to slide ${i + 1}`}
        aria-current={i === activeIndex ? "true" : undefined}
        className="
          flex
          h-4
          w-4
          sm:h-4
          sm:w-4
          md:h-5
          md:w-5
          items-center
          justify-center
          rounded-full
          border
          border-[#0D1E1E]
        "
      >
        {i === activeIndex && (
          <span className="h-3 w-3 rounded-full bg-[#439897]" />
        )}
      </button>
    ))}
  </div>

  {/* RIGHT ARROW */}
  <button
    type="button"
    onClick={() => goTo(positionRef.current + 1)}
    aria-label="Next testimonial"
    className="flex h-[30px] w-[30px] sm:h-[30px] sm:w-[30px] md:h-[40px] md:w-[40px] shrink-0 items-center justify-center"
  >
    <Image
      src={Righticon}
      alt="Next"
      width={32}
      height={32}
      className="h-full w-full object-contain"
    />
  </button>

</div>



        </div>
      </div>
    </section>
  );
}
