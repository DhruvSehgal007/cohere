"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import blogImage from "@/assets/images/Blogs/BlogImage.jpg";
import type { BlogSummary } from "@/utils/blogs";

export default function LatestInsights({ blogs }: { blogs: BlogSummary[] }) {
  const [visibleCount, setVisibleCount] = useState(6);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section className="pb-16 sm:pb-16 md:pb-24 lg:pb-24">
      <div className="container-custom">
        {/* Section Heading (Figma: Avenir Bold 40px, leading 49px) */}
        <div className="mb-10">
          <h2 className="text-[32px] sm:text-[36px] md:text-[40px] font-avenir font-bold text-[#0D1E1E] leading-[1.22] tracking-tight">
            Latest Insights
          </h2>
        </div>

        {/* Stable Cards Grid (Figma: 3 columns, 24px gap, cards 484x550) */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {blogs.slice(0, visibleCount).map((card, index) => {
            const isActive =
              hoveredIdx !== null ? hoveredIdx === index : index === 0;

            return (
              <Link
                key={card.slug}
                href={`/blog/${card.slug}`}
                onMouseEnter={() => setHoveredIdx(index)}
                className={`group relative flex flex-col justify-between w-full max-w-[484px] h-[480px] sm:h-[490px] md:h-[500px] p-6 sm:p-7 md:p-[28px] rounded-[16px] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#439897] transition-all duration-500 ease-in-out cursor-pointer border border-[#ededed] shadow-[2px_2px_8px_0px_rgba(0,0,0,0.06)] hover:shadow-[2px_6px_16px_0px_rgba(0,0,0,0.12)] hover:-translate-y-1 animate-fade-in ${isActive ? "bg-[#254f55]" : "bg-white"
                  }`}
              >
                {/* GRADIENT OVERLAY (Active/Hover state: #439897 to #2E262E) */}
                <div
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ease-in-out ${isActive ? "opacity-100" : "opacity-0"
                    }`}
                  style={{
                    background:
                      "linear-gradient(180deg, #439897 0%, #2E262E 100%)",
                  }}
                />

                {/* NOISE / TEXTURE OVERLAY */}
                <div
                  className={`pointer-events-none absolute inset-0 mix-blend-overlay transition-opacity duration-500 ease-in-out ${isActive ? "opacity-20" : "opacity-0"
                    }`}
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                  }}
                />

                {/* CONTENT WRAPPER */}
                <div className="relative z-10 flex flex-col justify-between h-full gap-4 sm:gap-5">
                  {/* Top Text Block */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <h3
                      className={`text-[18px] lg:text-[20px] font-avenir font-bold leading-[1.3] transition-colors duration-500 ${isActive ? "text-white" : "text-[#0D1E1E]"
                        }`}
                    >
                      {card.title}
                    </h3>
                    <p
                      className={`text-[16px] sm:text-[16px] md:text-[16px] lg:text-[18px] font-nunito-sans leading-[1.55] transition-colors duration-500 ${isActive ? "text-white/90" : "text-[#5B5B5B]"
                        }`}
                    >
                      {card.description}
                    </p>
                  </div>

                  {/* Bottom Image Container (Figma: rounded-12px) */}
                  <div className="relative w-full h-[240px] sm:h-[250px] md:h-[255px] rounded-[12px] overflow-hidden mt-auto flex-shrink-0 isolate [transform:translateZ(0)]">
                    <Image
                      src={card.image || blogImage}
                      unoptimized={!!card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 484px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105 transform-gpu will-change-transform"
                      loading="lazy"
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {blogs.length === 0 && <p>No articles have been published yet.</p>}
        {visibleCount < blogs.length && (
          <div className="mt-12 flex justify-center md:mt-16">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + 6)}
              className="rounded-full border border-gray-300 bg-white px-8 py-3.5 font-semibold text-gray-900 hover:bg-gray-50"
            >
              View More
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
