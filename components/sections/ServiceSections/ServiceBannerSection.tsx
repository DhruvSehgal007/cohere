"use client";

import Link from "next/link";
import Image from "next/image";
import ServiceBanner from "@/assets/images/Servicepage/Service-banner.png";

export default function HomeBanner() {
  return (
    <section className="w-full bg-white pt-24 sm:pt-28 md:pt-32 lg:pt-36 pb-16 md:pb-24">
      <div className="container-custom">

        {/* Main Layout */}
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-6 lg:gap-10 xl:gap-16">

          {/* Left Content */}
          <div className="w-full min-w-0 md:w-[60%] lg:w-[60%] xl:w-[62%]">

            {/* Label */}
            <div className="inline-flex items-center bg-[#439897] px-3 py-2 rounded-tr-[8px] rounded-br-[8px] mb-4">
              <span className="font-avenir text-[12px] sm:text-[14px] uppercase tracking-[0.2px] text-white">
                OUR SERVICES
              </span>
            </div>

            {/* Heading */}
            <h1 className="font-avenir font-normal text-[#2E262E] text-[32px] sm:text-[36px] md:text-[42px] lg:text-[50px] xl:text-[54px] leading-[1.05] tracking-[-1px] max-w-[500px] sm:max-w-[380px] md:max-w-[690px]">
              Workplace Compliance. Practical Guidance. Lasting Impact.
            </h1>

            {/* Description */}
            <p className="font-nunito-sans font-normal text-[#6B6B6B] text-[16px] sm:text-[16px] md:text-[18px] lg:text-[20px] leading-[1.35] mt-6 mb-6 sm:mt-10 sm:mb-10 max-w-[690px]">
              At Cohere Consultants, we bring unparalleled expertise and a proven
              track record in workplace legal compliance, PoSH training, and
              advisory services. Our deep industry knowledge, commitment to
              ethical practices, and pan-India support make us the preferred
              choice for organizations seeking comprehensive and compliant
              solutions.
            </p>

            {/* Button */}
            <div className="group mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact-us#enquiryform"
                className="secondary-btn inline-flex items-center justify-center text-center
                border border-[#1B3D3C] bg-white text-[#2E262E]
                hover:bg-[#FEBC5A] hover:border-[#FEBC5A]
                transition-all duration-300 font-avenir font-[800]
                text-[16px] w-full sm:w-auto px-6 py-3 rounded-lg"
              >
                Schedule a Consultation
              </Link>
            </div>

          </div>

          {/* Right Side Image */}
          <div className="w-full min-w-0 md:w-[40%] lg:w-[40%] xl:w-[38%] flex items-center justify-center md:justify-end">
            <Image
              src={ServiceBanner}
              alt="Cohere Workplace Compliance Services"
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