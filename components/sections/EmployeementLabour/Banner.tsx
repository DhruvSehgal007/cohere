"use client";

import Link from "next/link";
import Image from "next/image";
import EmploymentLabourBanner from "@/assets/images/EmployeementLabour/Employement-Labour-Banner.png";

export default function Banner() {
  return (
    <section className="w-full bg-white pt-24 sm:pt-28 md:pt-32 lg:pt-36 pb-16 md:pb-24">
      <div className="container-custom">

        {/* Main Layout */}
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-6 lg:gap-10 xl:gap-16">

          {/* Left Content */}
          <div className="w-full min-w-0 md:w-[60%] lg:w-[60%] xl:w-[62%]">

            {/* Label */}
            <div className="inline-flex items-center bg-[#439897] px-3 py-1.5 rounded-tr-[8px] rounded-br-[8px] mb-4">
              <span className="font-avenir text-[12px] sm:text-[14px] uppercase tracking-[0.2px] text-white">
                EMPLOYMENT & LABOUR
              </span>
            </div>

            {/* Heading */}
            <h1 className="capitalize font-avenir font-normal text-[#2E262E] text-[32px] sm:text-[36px] md:text-[42px] lg:text-[54px] xl:text-[64px] leading-[1.05] tracking-[-1px] max-w-[500px] sm:max-w-[380px] md:max-w-[720px]">
              Investigations, dispute resolution and workplace conflict
            </h1>

            {/* Description */}
            <p className="font-nunito-sans font-normal text-[#6B6B6B] text-[16px] sm:text-[16px] md:text-[18px] lg:text-[20px] leading-[1.35] mt-6 mb-6 sm:mt-10 sm:mb-10 max-w-[640px]">
              A grievance about a supervisor, an anonymous disclosure and an
              allegation of misconduct can each reach the same HR inbox. We
              help organisations choose an appropriate process, identify who
              should conduct it and establish what decision the employer
              needs to make.
            </p>

            {/* Button */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact-us#enquiryform"
                className="
                  inline-flex items-center justify-center text-center
                  bg-[#FEBC5A] border border-[#FEBC5A]
                  hover:bg-[#F5AC40] hover:border-[#F5AC40]
                  text-[#2E262E]
                  transition-all duration-300 ease-in-out
                  font-avenir font-[800]
                  text-[14px] sm:text-[16px]
                  py-[12px] px-[12px]
                  md:py-[14px] md:px-[20px]
                  lg:py-[14px] lg:px-[20px]
                  max-w-[200px] sm:max-w-[220px]
                  md:max-w-[220px] lg:max-w-[220px]
                  rounded-[8px]
                "
              >
                Talk to an Expert
              </Link>
            </div>

          </div>

          {/* Right Side Image */}
          <div className="w-full min-w-0 md:w-[40%] lg:w-[40%] xl:w-[38%] flex items-center justify-center md:justify-end">
            <Image
              src={EmploymentLabourBanner}
              alt="Employment and Labour"
              priority
              sizes="(max-width: 767px) 100vw, 40vw"
              className="w-full h-auto object-contain max-w-[300px] sm:max-w-[380px] md:max-w-[350px] lg:max-w-[450px] xl:max-w-[520px]"
            />
          </div>

        </div>
      </div>
    </section>
  );
}