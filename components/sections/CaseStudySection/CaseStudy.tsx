// src/sections/CaseStudySection/CaseStudy.tsx

"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

import EventContent from "@/components/common/EventContent";
import { caseSections, type CaseStudyText, type CaseStudyEntry } from "@/utils/caseStudies";
import clientIcon from "@/assets/images/CaseStudy/client-icon.svg";
import summaryImage from "@/assets/images/CaseStudy/summay-image.png";
import practiceBackground from "@/assets/images/CaseStudy/attorney-background.png";

import practiceSideImage from "@/assets/images/CaseStudy/Good-Practice.png";

function CaseContent({ value }: { value: CaseStudyText }) {
  return typeof value === "string"
    ? <EventContent paragraphs={[value]} />
    : <EventContent content={value} paragraphs={[]} />;
}

export function CaseStudy({ entries }: { entries: CaseStudyEntry[] }) {
  const [selectedId, setSelectedId] = useState<string>();
  const [selectedLearning, setSelectedLearning] = useState(0);
  const active = entries.find(({ id }) => id === selectedId) ?? entries[0];

  if (!active) {
    return <p className="container-custom pb-16">No case studies are available yet.</p>;
  }

  const activeLearning = selectedLearning < active.learnings.length ? selectedLearning : 0;

  const contentVariants = {
    hidden: {
      opacity: 0,
      y: 28,
      scale: 0.985,
      filter: "blur(3px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
    },
    exit: {
      opacity: 0,
      y: -18,
      scale: 0.99,
      filter: "blur(2px)",
    },
  };

  const learningVariants = {
    hidden: {
      opacity: 0,
      y: 16,
    },
    visible: {
      opacity: 1,
      y: 0,
    },
    exit: {
      opacity: 0,
      y: -10,
    },
  };

  return (
    <main className="bg-background pb-16 sm:pb-16 md:pb-24 lg:pb-24">
      {/* =====================================================
          TOP HEADING
      ===================================================== */}
      <div className="container-custom mb-10 px-4 sm:px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="w-full md:w-1/2">
            <div className="inline-flex items-center rounded-br-[8px] rounded-tr-[8px] bg-[#439897] px-3 py-2">
              <span className="font-avenir text-[12px] uppercase tracking-[0.2px] text-white sm:text-[14px]">
                CATEGORIES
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

                lg:max-w-[600px]
              "
            >
              Explore Case Study Categories
            </h2>
          </div>

          <p
            className="
              w-full
              font-nunito-sans
              text-[16px]
              leading-6
              text-[#5B5B5B]

              sm:text-[16px]
              sm:leading-7

              md:w-1/2
              md:text-right
              md:text-[16px]

              lg:max-w-[520px]
              lg:text-right
              lg:text-[18px]
            "
          >
            Browse expert case studies, practical resources, compliance
            updates, & workplace insights designed to help organizations build
            safer, more inclusive, & legally compliant workplaces.
          </p>
        </div>
      </div>

      <nav
        aria-label="Case study categories"
        tabIndex={0}
        className="container-custom flex gap-4 overflow-x-auto pt-2 pb-3 [scrollbar-color:#439897_#E6EEEE] [scrollbar-width:thin] [&::-webkit-scrollbar]:h-1 [&::-webkit-scrollbar-button]:hidden [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#439897] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[#E6EEEE]"
      >
        {entries.map((entry) => (
          <button
            type="button"
            key={entry.id}
            onClick={() => {
              setSelectedId(entry.id);
              setSelectedLearning(0);
            }}
            aria-pressed={entry.id === active.id}
            className={`min-h-[70px] w-[min(80%,18rem)] shrink-0 rounded-[5px] border px-5 py-3 font-nunito-sans-bold shadow-sm transition-colors sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)] ${
              entry.id === active.id
                ? "border-transparent bg-[#FEBC5A] text-black"
                : "border-[#D9D9D9] bg-white text-[#5B5B5B] hover:bg-[#FEBC5A] hover:text-black"
            }`}
          >
            {entry.category}
          </button>
        ))}
      </nav>

      {/* =====================================================
          ALL CHANGING CASE CONTENT
      ===================================================== */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          variants={contentVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {/* =================================================
              HERO
          ================================================= */}
          <section className="relative mt-24 bg-[#439897] pt-8 pb-44 sm:pt-10 sm:pb-28 lg:pt-10 lg:pb-44">
            <div className="container-custom relative z-10 flex flex-col items-center justify-around gap-3 px-4 text-center sm:flex-row sm:text-left">
              <h1 className="font-avenir tracking-tight text-white">
                <span className="text-[32px] font-bold leading-[40px] sm:text-[40px] sm:leading-[48px] lg:text-[48px] lg:leading-[58px]">
                  Case
                </span>{" "}
                <span className="text-[32px] font-normal leading-[40px] sm:text-[40px] sm:leading-[48px] lg:text-[48px] lg:leading-[58px]">
                  Study
                </span>
              </h1>

              <motion.p
                initial={{
                  opacity: 0,
                  x: 20,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 0.45,
                  delay: 0.08,
                }}
                className="font-nunito-sans-bold text-[16px] leading-[22px] tracking-[2%] text-white sm:text-[18px] sm:leading-[24px] lg:text-[22px] lg:leading-[26px]"
              >
                {active.title}
              </motion.p>
            </div>
          </section>

          {/* =================================================
              CASE DETAILS
          ================================================= */}
          <section className="casestudydiv">
            <div className="container-custom relative z-20 -top-[100px] lg:-top-[148px]">
              <motion.div
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.55,
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-[12px] border border-[#0000001C] bg-white px-6 py-6 shadow-[4px_4px_12px_rgba(0,0,0,0.12)] sm:px-8 sm:py-7 lg:px-11 lg:py-8"
              >
                <h2 className="font-nunito-sans-bold text-[28px] leading-[36px] text-[#0D1E1E] sm:text-[34px] sm:leading-[42px] lg:text-[40px] lg:leading-[48px]">
                  Case Details
                </h2>

                <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-9 lg:grid-cols-4 lg:gap-x-8">
                  {active.details.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{
                        opacity: 0,
                        y: 18,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        duration: 0.4,
                        delay: 0.08 + index * 0.05,
                      }}
                      className="flex flex-col items-center text-center"
                    >
                      <span className="flex h-[60px] w-[60px] items-center justify-center rounded-[5px] bg-[#439897] sm:h-[70px] sm:w-[70px] lg:h-[80px] lg:w-[80px]">
                        <Image
                          src={clientIcon.src}
                          width={44}
                          height={44}
                          alt=""
                          className="h-[34px] w-[34px] object-contain sm:h-[40px] sm:w-[40px] lg:h-[44px] lg:w-[44px]"
                        />
                      </span>

                      <span className="mt-3 font-nunito-sans text-[14px] leading-[20px] tracking-[2%] text-[#5B5B5B] sm:text-[16px] sm:leading-[23px] lg:mt-4 lg:text-[20px] lg:leading-[26px] lg:tracking-[4%]">
                        {item.label}
                      </span>

                      <span className="mt-1 font-nunito-sans-bold text-[14px] leading-[20px] tracking-[2%] text-[#439897] sm:text-[16px] sm:leading-[23px] lg:text-[20px] lg:leading-[26px] lg:tracking-[4%]">
                        {item.value}
                      </span>
                    </motion.div>
                  ))}
                </div>

              </motion.div>
            </div>
          </section>

          {/* =================================================
              SUMMARY
          ================================================= */}
          <section className="container-custom mx-auto grid min-w-0 max-w-full gap-10 overflow-hidden px-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[70px]">
            {/* IMAGE */}
            <motion.div
              initial={{
                opacity: 0,
                x: -35,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.55,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative mx-auto w-full min-w-0 max-w-[430px] overflow-hidden"
            >
              <Image
                src={summaryImage}
                alt=""
                width={900}
                height={900}
                sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) 430px, 430px"
                className="h-auto w-full max-w-full object-contain"
              />
            </motion.div>

            {/* CONTENT */}
            <motion.div
              initial={{
                opacity: 0,
                x: 35,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.55,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-full min-w-0 max-w-full"
            >
              <h2 className="font-avenir text-[28px] font-extrabold text-[#0D1E1E] sm:text-[34px] lg:text-[40px]">
                {caseSections.summary}
              </h2>
              <div className="mt-5 whitespace-pre-line font-nunito-sans leading-relaxed text-[#5B5B5B]">
                <CaseContent value={active.summary} />
              </div>
              {(["problem", "approach"] as const).map((section) => (
                <div key={section} className="mt-8">
                  <h3 className="font-nunito-sans-bold text-xl text-[#0D1E1E]">{caseSections[section]}</h3>
                  <div className="mt-3 whitespace-pre-line font-nunito-sans leading-relaxed text-[#5B5B5B]">
                    <CaseContent value={active[section]} />
                  </div>
                </div>
              ))}
            </motion.div>
          </section>

          <section
            className="mt-14 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${practiceBackground.src})`,
            }}
          >
            <div className="container-custom mx-auto flex min-h-[300px] items-center px-4 py-12 sm:min-h-[330px] sm:py-14 lg:min-h-[360px] lg:py-16">
              <div className="flex w-full min-w-0 flex-col gap-8 sm:flex-row sm:items-center sm:justify-between lg:gap-20">
                {/* CONTENT */}
                <motion.div
                  initial={{
                    opacity: 0,
                    x: -30,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.3,
                  }}
                  transition={{
                    duration: 0.55,
                  }}
                  className="w-full max-w-[900px] min-w-0"
                >
                  <h2 className="font-avenir text-[28px] font-extrabold leading-[36px] text-[#0D1E1E] sm:text-[34px] sm:leading-[42px] lg:text-[40px] lg:leading-[49px]">
                    {caseSections.goodPractice}
                  </h2>

                  <div className="mt-5 max-w-[850px] whitespace-pre-line font-nunito-sans text-[14px] leading-[22px] tracking-[0.04em] text-[#5B5B5B] sm:mt-6 sm:text-[16px] sm:leading-[24px] lg:text-[18px] lg:leading-[26px]">
                    <CaseContent value={active.goodPractice} />
                  </div>
                </motion.div>

                {/* IMAGE */}
                <motion.div
                  initial={{
                    opacity: 0,
                    x: 30,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.3,
                  }}
                  transition={{
                    duration: 0.55,
                  }}
                  className="relative mx-auto h-auto w-full max-w-[300px] shrink-0 sm:max-w-[345px] lg:w-[380px] lg:max-w-none"
                >
                  <Image
                    src={practiceSideImage}
                    alt=""
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 345px, 380px"
                    className="h-auto w-full rounded-[20px] object-contain"
                  />
                </motion.div>
              </div>
            </div>
          </section>

          <section className="container-custom mx-auto mt-16 px-4 sm:mt-20 lg:mt-24">
            {/* <h2 className="mb-5 font-avenir text-[28px] font-extrabold text-[#0D1E1E] sm:text-[34px] lg:text-[40px]">
              Key Learnings
            </h2> */}
            <div className="flex justify-start lg:justify-end">
              <div className="flex w-fit max-w-full flex-wrap border-b border-dashed border-[#8A8A8A]">
                {active.learnings.map((_, i) => {
                  const isActive = i === activeLearning;

                  return (
                    <button
                      type="button"
                      key={i}
                      aria-pressed={isActive}
                      onClick={() => setSelectedLearning(i)}
                      className={`
                        relative
                        min-w-[95px]
                        px-4
                        pb-3
                        text-center
                        font-nunito-sans-bold
                        text-[16px]
                        leading-[18px]
                        tracking-[0.04em]

                        transition-all
                        duration-300

                        sm:min-w-[110px]
                        sm:text-[18px]
                        sm:leading-[20px]

                        lg:min-w-[125px]
                        lg:px-5
                        lg:pb-3
                        lg:text-[20px]
                        lg:leading-[22px]

                        ${
                          isActive
                            ? "text-[#006C6E]"
                            : "text-[#2E262E] hover:text-[#006C6E]"
                        }
                      `}
                    >
                      Learning {i + 1}

                      {isActive && (
                        <motion.span
                          layoutId="learning-active-line"
                          transition={{
                            type: "spring",
                            stiffness: 450,
                            damping: 35,
                          }}
                          className="absolute bottom-[-1px] left-0 h-[2px] w-full bg-[#006C6E]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div aria-live="polite" className="mt-7 sm:mt-8 lg:mt-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLearning}
                  variants={learningVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{
                    duration: 0.35,
                    ease: "easeOut",
                  }}
                >
                  <div className="font-nunito-sans text-[14px] leading-[22px] tracking-[0.04em] text-[#5B5B5B] sm:text-[16px] sm:leading-[24px] lg:text-[18px] lg:leading-[26px]">
                    <CaseContent value={active.learnings[activeLearning]} />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </section>
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
