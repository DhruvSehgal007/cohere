"use client";

import Image from "next/image";
import Link from "next/link";

import MailIcon from "@/assets/images/Contactus/mail-icon.svg";
import PhoneIcon from "@/assets/images/Contactus/phone-icon.svg";
import WebsiteIcon from "@/assets/images/Contactus/website-icon.svg";

export default function ContactInformation() {
  const contactDetails = [
    {
      title: "Email",
      value: "info@cohereconsultants.com",
      icon: MailIcon,
      href: "mailto:info@cohereconsultants.com",
    },
    {
      title: "Phone",
      value: "+91 89044 47004",
      icon: PhoneIcon,
      href: "tel:+918904447004",
    },
    {
      title: "Website",
      value: "www.cohereconsultants.com",
      icon: WebsiteIcon,
      href: "https://www.cohereconsultants.com",
    },
  ];

  return (
    <section className="pb-16 sm:pb-16 md:pb-24 lg:pb-24">
      <div className="container-custom">
        {/* Label */}
        <div className="mb-10">
          <div className="flex flex-col gap-3 md:gap-10 md:flex-row md:items-end md:justify-between">
            <div className="w-full md:w-1/2">
              <div className="inline-flex items-center bg-[#439897] px-3 py-1.5 rounded-tr-[8px] rounded-br-[8px]">
                <span className="uppercase font-avenir text-[12px] sm:text-[14px] uppercase tracking-[0.2px] text-white uppercase">
                  Contact Information
                </span>
              </div>

              <h2
                className="
                mt-3
                w-full
                font-avenir
                font-extrabold
                leading-[1.15]
                text-[#101C1C]
                md:mt-4
                lg:max-w-[600px]
                text-[32px]
                sm:text-[36px]
                md:text-[40px]
              "
              >
                Connect With Our Team
              </h2>
            </div>
          </div>
        </div>

        {/* Contact Cards */}
        {/* Contact Cards */}
<div className="mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
  {contactDetails.map((item) => (
    <Link
      key={item.title}
      href={item.href}
      target={item.title === "Website" ? "_blank" : undefined}
      rel={item.title === "Website" ? "noopener noreferrer" : undefined}
      className="group relative isolate block min-w-0 rounded-[12px]"
    >
      {/* Golden Back Layer */}
      <div
        className="absolute inset-0 rounded-[12px] bg-[#FEBC5A]
        opacity-0 translate-x-0 translate-y-0
        group-hover:opacity-100
        group-hover:translate-x-[10px]
        group-hover:-translate-y-[10px]
        transition-all duration-500 ease-in-out"
      />

      {/* Main Card */}
      <div
        className="relative overflow-hidden flex h-full min-w-0
        items-center gap-4 lg:gap-5 bg-white
        border border-[#F2F2F2] rounded-[12px] p-5 lg:p-6
        shadow-[0_4px_12px_rgba(0,0,0,0.10)]
        group-hover:border-transparent
        transition-all duration-500 ease-in-out"
      >
        {/* Solid Dark Green Sliding Layer */}
        <div
          className="absolute inset-0 bg-[#195D60]
          -translate-x-full
          group-hover:translate-x-0
          transition-transform duration-500 ease-in-out"
        />

        {/* Icon */}
        <div
          className="relative z-10 w-[56px] h-[56px]
          sm:w-[64px] sm:h-[64px]
          lg:w-[72px] lg:h-[72px]
          shrink-0 flex items-center justify-center
          rounded-full bg-[#CDE6E4]
          group-hover:bg-white/15
          transition-colors duration-500"
        >
          <Image
            src={item.icon}
            alt={item.title}
            className="w-[26px] h-[26px]
            sm:w-[30px] sm:h-[30px]
            lg:w-[34px] lg:h-[34px]
            object-contain
            group-hover:brightness-0 group-hover:invert
            transition-all duration-500"
          />
        </div>

        {/* Contact Content */}
        <div className="relative z-10 flex min-w-0 flex-col gap-2">
          <span
            className="font-nunito-sans font-normal
            text-[#6C6C6C] text-[16px] sm:text-[18px]
            group-hover:text-white
            transition-colors duration-500"
          >
            {item.title}
          </span>

          <p
            className="font-nunito-sans-extra-bold
            text-[#000000] text-[16px] sm:text-[18px]
            md:text-[20px] xl:text-[20px]
            break-words group-hover:text-white
            transition-colors duration-500"
          >
            {item.value}
          </p>
        </div>
      </div>
    </Link>
  ))}
</div>
      </div>
    </section>
  );
}
