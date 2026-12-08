import Link from "next/link";
import Image from "next/image";
import getInTouchBg from "@/assets/images/homepage/get-in-touch-bg.png";

export default function WhyMatters() {
  return (
    <section className="pb-16 sm:pb-16 md:pb-24 lg:pb-24">
      <div className="container-custom">
        <div className="relative overflow-hidden rounded-[24px]">

          {/* Background Image */}
          <Image
            src={getInTouchBg}
            alt=""
            fill
            className="object-cover object-center"
          />

          {/* Content */}
          <div className="relative z-10 flex min-h-[420px] md:min-h-[500px] xl:min-h-[560px] flex-col items-center justify-center px-5 sm:px-6 py-14 sm:py-16 lg:py-20 text-center">

            <span className="uppercase inline-block w-full max-w-[196px] rounded-[5px] bg-white px-4 py-2 font-avenir text-[16px] sm:text-[16px] md:text-[18px] lg:text-[18px] font-normal text-[#439897]">
              Why It Matters
            </span>

            <h3 className="mt-4 max-w-[560px] font-avenir font-extrabold text-white leading-tight text-[32px] sm:text-[36px] lg:text-[40px] xl:text-[40px]">
              Creating Workplaces Built on Respect & Responsibility
            </h3>

            <p className="mt-4 max-w-[800px] font-nunito-sans font-normal text-white leading-relaxed text-[16px] sm:text-[16px] md:text-[18px] lg:text-[18px]">
              Effective workplace practices go beyond compliance. They encourage awareness, strengthen accountability, support fair processes, and help organisations build environments where employees feel respected, heard, and supported.
            </p>

            <div className="group mt-10 lg:mt-16 flex w-full flex-col items-center gap-4 sm:flex-row sm:justify-center">

  {/* First Button */}
  <Link
    href="/contact-us#enquiryform"
    className="
      inline-flex items-center justify-center text-center uppercase
      w-full max-w-[290px] rounded-[10px]
      border border-[#FEBC5A] bg-[#FEBC5A]
      px-6 py-3
      font-nunito-sans-extra-bold
      text-[14px] sm:text-[16px] md:text-[18px] lg:text-[18px]
      text-[#0D1E1E]
      hover:bg-[#F5AC40]
      hover:border-[#F5AC40]
      group-has-[.secondary-btn:hover]:bg-transparent
      group-has-[.secondary-btn:hover]:border-white
      group-has-[.secondary-btn:hover]:text-white
      transition-all duration-300 ease-in-out
    "
  >
    Talk to an Expert
  </Link>

  {/* Second Button */}
  <Link
    href="/contact-us"
    className="
      secondary-btn
      inline-flex items-center justify-center text-center
      w-full max-w-[290px] rounded-[10px]
      border border-white bg-transparent
      px-6 py-3
      font-nunito-sans-extra-bold
      text-[14px] sm:text-[16px] md:text-[18px] lg:text-[18px]
      text-white
      hover:bg-[#FEBC5A]
      hover:border-[#FEBC5A]
      hover:text-[#0D1E1E]
      transition-all duration-300 ease-in-out
    "
  >
    CONTACT US
  </Link>

</div>
          </div>
        </div>
      </div>
    </section>
  );
}