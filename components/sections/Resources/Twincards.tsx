"use client";

import Image from "next/image";
import Link from "next/link";
import downloadIcon from "@/assets/images/Keepitright/download-icon.png";
import JudgementsImage from "@/assets/images/Resources/Judgements.png";
import AdvisoriesImage from "@/assets/images/Resources/Advisories.png";

export default function Twincards() {
  return (
    <section
      className="
        relative
        w-full
        bg-[#439897]
        md:bg-[linear-gradient(to_right,#439897_50%,#FEBC5A_50%)]
      "
    >
      <div className="container-custom !px-0 md:!px-[clamp(15px,3vw,50px)]">
        <div className="grid grid-cols-1 md:grid-cols-2">

          {/* ================= LEFT CARD ================= */}
          <div
            id="judgments"
            className="
              flex
              flex-col
              items-start
              bg-[#439897]
              px-4
              py-10

              sm:px-6
              sm:py-12

              md:bg-transparent
              md:py-14
              md:pr-8

              lg:pr-12
              lg:py-16
            "
          >
            {/* JUDGMENTS IMAGE */}
            <div
              className="
                relative
                w-full max-w-[680px] aspect-[680/328]
                rounded-[12px]
                overflow-hidden
              "
            >
              <Image
                src={JudgementsImage}
                alt="Landmark Judgments"
                fill
                sizes="(max-width: 767px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            {/* CATEGORY LABEL */}
            <span
              className="
                mt-[40px]
                inline-block
                rounded-[3px]
                bg-white
                px-2
                py-1
                font-avenir
                text-[14px]
                font-normal
                uppercase
                text-[#439897]
              "
            >
              JUDGMENTS
            </span>

            {/* HEADING */}
            <h2
              className="
                mt-3
                font-avenir
                text-[24px]
                font-bold
                leading-[1.2]
                text-white
                mt-[13px]
                sm:text-[32px]
                md:text-[34px]
                lg:text-[40px]
                xl:text-[40px]
              "
            >
              Understanding the Law Through Landmark Judgments
            </h2>

            {/* DESCRIPTION */}
            <p
              className="
                font-nunito-sans
                text-[16px]
                font-normal
                leading-[1.6]
                text-white
                mt-[18px]
                sm:mt-[18px]
                md:mt-[18px]
                lg:mt-[30px]
                sm:text-[16px]
                lg:text-[20px]
              "
            >
              Stay updated with important court judgments and legal
              developments shaping workplace compliance. Explore
              simplified insights and practical takeaways from
              significant cases related to PoSH, employment law,
              workplace rights, and organizational responsibility.
            </p>

            {/* BUTTON */}
            <button
              type="button"
              className="
                inline-flex items-center justify-center text-center
                mt-6
                sm:mt-10
                md:mt-10
                lg:mt-12
                inline-flex
                items-center
                justify-center
                gap-3
                rounded-[8px]
                bg-[#FEBC5A]
                px-4
                py-2
                sm:px-4
                sm:py-3
                md:px-4
                md:py-3
                lg:px-4
                lg:py-3
                xl:px-8
                xl:py-4
                font-nunito-sans
                text-[16px]
                text-[#101C1C]
                transition-colors
                duration-200
                hover:bg-[#F4A936]
                sm:text-[16px]
                md:text-[16px]
                lg:text-[18px]
                xl:text-[20px]
              "
            >
              EXPLORE JUDGEMENTS

              <Image
                src={downloadIcon}
                alt=""
                width={18}
                height={18}
                className="h-[18px] w-[18px] sm:h-[18px] sm:w-[18px] h-[18px] w-[18px] object-contain"
              />
            </button>
          </div>

          {/* ================= RIGHT CARD ================= */}
          <div
            id="advisories"
            className="
              flex
              flex-col
              items-start
              bg-[#FEBC5A]
              px-4
              py-10

              sm:px-6
              sm:py-12

              md:bg-transparent
              md:py-14
              md:pl-8

              lg:pl-12
              lg:py-16
            "
          >
            {/* ADVISORIES IMAGE */}
            <div
              className="
                relative
                w-full max-w-[680px] aspect-[680/328]
                rounded-[12px]
                overflow-hidden
              "
            >
              <Image
                src={AdvisoriesImage}
                alt="Workplace Advisories"
                fill
                sizes="(max-width: 767px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            {/* CATEGORY LABEL */}
            <span
              className="
                mt-[40px]
                inline-block
                rounded-[3px]
                bg-[#439897]
                px-2
                py-1
                font-avenir
                text-[14px]
                font-normal
                uppercase
                text-white
              "
            >
              ADVISORIES
            </span>

            {/* HEADING */}
            <h2
              className="
                mt-3
                font-avenir
                text-[24px]
                font-bold
                leading-[1.2]
                text-black
                mt-[13px]
                sm:text-[32px]
                md:text-[34px]
                lg:text-[40px]
                xl:text-[40px]
              "
            >
              Timely Guidance for Changing Workplaces
            </h2>

            {/* DESCRIPTION */}
            <p
              className="
                mt-[18px]
                sm:mt-[18px]
                md:mt-[18px]
                lg:mt-[30px]
                font-nunito-sans
                text-[16px]
                font-normal
                leading-[1.6]
                text-[#101C1C]
                sm:text-[16px]
                md:text-[16px]
                lg:text-[18px]
                xl:text-[20px]
              "
            >
              Keep pace with evolving workplace regulations, legal
              developments, and compliance requirements. Our advisories
              provide clear, practical guidance to help organizations
              understand what has changed, why it matters, and what
              action may be required.
            </p>

            {/* BUTTON */}
            <Link
              href="/advisories"
              className="
                inline-flex items-center justify-center text-center
                mt-6
                sm:mt-8
                md:mt-8
                lg:mt-10
                xl:mt-12
                inline-flex
                items-center
                justify-center
                gap-3
                rounded-[8px]
                bg-[#439897]
                px-4
                py-2
                sm:px-4
                sm:py-3
                md:px-4
                md:py-3
                lg:px-4
                lg:py-3
                xl:px-8
                xl:py-4
                font-nunito-sans
                text-[16px]
                text-[#101C1C]
                transition-colors
                duration-200
                hover:bg-[#F4A936]
                sm:text-[16px]
                md:text-[16px]
                lg:text-[18px]
                xl:text-[20px]
              "
            >
              EXPLORE ADVISORIES

              <Image
                src={downloadIcon}
                alt=""
                width={18}
                height={18}
                className="h-[18px] w-[18px] sm:h-[18px] sm:w-[18px] h-[18px] w-[18px] object-contain"
              />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}