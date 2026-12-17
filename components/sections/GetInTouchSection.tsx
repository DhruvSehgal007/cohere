import Link from "next/link";
import Image from "next/image";
import getInTouchBg from "@/assets/images/homepage/get-in-touch-bg.png";

export default function GetInTouchSection() {
  return (
    <section className="relative overflow-hidden">
      <Image
        src={getInTouchBg}
        alt=""
        fill
        priority
        className="-z-10 object-cover object-center"
      />

      <div className="container-custom flex min-h-[420px] md:min-h-[500px] xl:min-h-[560px] flex-col items-center justify-center px-5 sm:px-6 py-14 sm:py-16 lg:py-20 text-center">

        <span className="inline-block w-full max-w-[196px] rounded-[5px] bg-white px-4 py-2 font-avenir text-[16px] sm:text-[16px] md:text-[18px]lg:text-[18px] font-normal text-[#439897]">
          GET IN TOUCH
        </span>

        <h3 className="mt-4 max-w-[840px] font-avenir font-extrabold text-white leading-tight text-[32px] sm:text-[36px] lg:text-[40px] xl:text-[40px]">
          Building respectful workplaces starts with the right conversation.
        </h3>

        <p className="mt-4 max-w-[1184px] font-nunito-sans font-normal text-white leading-relaxed text-[16px] sm:text-[16px] md:text-[18px] lg:text-[18px]">
          Whether you need support with PoSH compliance, Internal Committee
          advisory, workplace investigations, training programmes, annual
          reporting, or workplace resources, our team is here to help.
        </p>

        {/* <div className="mt-10 lg:mt-16 flex w-full flex-col items-center gap-4 sm:flex-row sm:justify-center">

          <button type="button" className="inline-flex items-center justify-center text-center w-full max-w-[290px] rounded-[10px] bg-[#FEBC5A] px-6 py-3 font-nunito-sans-extra-bold text-[14px] sm:text-[16px] md:text-[18px] lg:text-[18px] text-[#0D1E1E] transition hover:bg-gray-100">
            BOOK A CONSULTATION
          </button>

          <Link href="/#contact" className="inline-flex items-center justify-center text-center w-full max-w-[290px] rounded-[10px] border border-white bg-transparent px-6 py-3 font-nunito-sans-extra-bold text-[14px] sm:text-[16px] md:text-[18px] lg:text-[18px] text-white transition hover:bg-white/10">
            CONTACT US
          </Link>

        </div> */}
        <div className="group mt-10 lg:mt-16 flex w-full flex-col items-center gap-4 sm:flex-row sm:justify-center">
  <Link
    href="/contact-us#enquiryform"
    className="inline-flex items-center justify-center text-center 
    w-full max-w-[290px] rounded-[10px] 
    border border-[#FEBC5A] bg-[#FEBC5A] 
    px-6 py-3 font-nunito-sans-extra-bold 
    text-[14px] sm:text-[16px] md:text-[18px] lg:text-[18px] 
    text-[#0D1E1E] transition-all duration-300
    group-has-[.secondary-btn:hover]:bg-transparent
    group-has-[.secondary-btn:hover]:border-white
    group-has-[.secondary-btn:hover]:text-white"
  >
    BOOK A CONSULTATION
  </Link>

  <Link
    href="/contact-us"
    className="secondary-btn inline-flex items-center justify-center 
    text-center w-full max-w-[290px] rounded-[10px] 
    border border-white bg-transparent px-6 py-3 
    font-nunito-sans-extra-bold 
    text-[14px] sm:text-[16px] md:text-[18px] lg:text-[18px] 
    text-white transition-all duration-300
    hover:bg-[#FEBC5A] hover:border-[#FEBC5A]
    hover:text-[#0D1E1E]"
  >
    CONTACT US
  </Link>
</div>
      </div>
    </section>
  );
}