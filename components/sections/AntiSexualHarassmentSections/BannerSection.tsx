"use client";

import Link from "next/link";
import Image from "next/image";
import AntisexualHarassmentBanner from "@/assets/images/AntisexualHarassment/Anti-sexual-harassment-banner.png";

export default function BannerSection() {
  return (
    <section className="w-full bg-white pt-24 sm:pt-28 md:pt-32 lg:pt-46 pb-16 md:pb-24">
      <div className="container-custom">

        {/* Main Layout */}
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-6 lg:gap-10 xl:gap-16">

          {/* Left Content */}
          <div className="w-full min-w-0 md:w-[60%] lg:w-[60%] xl:w-[64%]">

            {/* Label */}
            <div className="inline-flex items-center bg-[#439897] px-3 py-2 rounded-tr-[8px] rounded-br-[8px] mb-4">
              <span className="font-avenir text-[12px] sm:text-[14px] uppercase tracking-[0.2px] text-white">
                ANTI SEXUAL HARASSMENT
              </span>
            </div>

            {/* Heading */}
            <h1 className="font-avenir font-normal text-[#2E262E] text-[32px] sm:text-[36px] md:text-[42px] lg:text-[50px] xl:text-[54px] leading-[1.05] tracking-[-1px] max-w-[500px] sm:max-w-[500px] md:max-w-[900px]">
              Creating Respectful & Safer Workplaces Through Prevention, Awareness & Action
            </h1>

            {/* Description */}
            <p className="font-nunito-sans font-normal text-[#6B6B6B] text-[16px] sm:text-[16px] md:text-[18px] lg:text-[20px] leading-[1.35] mt-6 mb-6 sm:mt-10 sm:mb-10 max-w-[620px]">
              We help organisations strengthen workplace culture through PoSH
              compliance, Internal Committee support, awareness programmes,
              workplace investigations, and practical guidance that promotes
              safe, respectful, and legally compliant workplaces.
            </p>

            {/* Buttons */}
            {/* Buttons */}
<div className="group flex flex-wrap items-center gap-4">

  {/* First Button */}
  <Link
    href="/contact-us#enquiryform"
    className="
      inline-flex items-center justify-center text-center
      border border-[#FEBC5A] bg-[#FEBC5A]
      text-[#2E262E]
      hover:bg-[#F5AC40]
      hover:border-[#F5AC40]
      group-has-[.secondary-btn:hover]:bg-white
      group-has-[.secondary-btn:hover]:border-[#1B3D3C]
      group-has-[.secondary-btn:hover]:text-[#1B3D3C]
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

  {/* Second Button */}
  <Link
    href="/contact-us#enquiryform"
    className="
      secondary-btn
      inline-flex items-center justify-center text-center
      bg-white border border-[#1B3D3C]
      text-[#1B3D3C]
      hover:bg-[#FEBC5A]
      hover:border-[#FEBC5A]
      hover:text-[#2E262E]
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
    Request Consultation
  </Link>

</div>
          </div>

          {/* Right Side Image */}
          <div className="w-full min-w-0 md:w-[40%] lg:w-[40%] xl:w-[38%] flex items-center justify-center md:justify-end">
            <Image
              src={AntisexualHarassmentBanner}
              alt="Anti Sexual Harassment Workplace Support"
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