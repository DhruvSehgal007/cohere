import Image from "next/image";
import vector from "@/assets/images/About/Aboutimg.svg";
import aboutmobile from "@/assets/images/About/about-mobile.png";

export default function AboutCohere() {
  return (
    <section className="relative overflow-hidden pb-16 sm:pb-16 md:pb-24 lg:pb-24">
      <div className="container-custom relative z-10 px-4 sm:px-6">

        {/* TOP CONTENT */}
        <div className="flex flex-col gap-4 lg:flex-row lg:justify-between">

          {/* LEFT CONTENT */}
          <div className="w-full lg:w-1/2">
            <div className="inline-flex items-center bg-[#439897] px-3 py-1.5 rounded-tr-[8px] rounded-br-[8px]">
              <span className="font-avenir text-[12px] sm:text-[14px] uppercase tracking-[0.2px] text-white">
                ABOUT COHERE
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
              Leading the Way in Workplace Compliance and Best Practices
            </h2>
          </div>

          {/* RIGHT CONTENT */}
          <p
            className="
              w-full
              font-nunito-sans
              text-[16px]
              leading-[26px]
              text-[#2E262E]
              tracking-[0.04em]
              sm:leading-7
              lg:max-w-[739px]
              lg:w-1/2
              lg:text-[18px]
            "
          >
            Cohere is a specialist Indian workplace law practice. Our lawyers
            serve as External Members, conduct investigations, advise employers
            and train the people who put workplace policies into effect. HR
            professionals, counsellors, social workers and healthcare
            professionals bring additional perspectives to that work. Our
            experience across India includes 5,50,000+ people trained and
            10,000+ cases handled.

            <br />
            <br />

            Our work has roots in the development of India’s workplace
            protections. Before co-founding Cohere, Dr. Devika Singh led the
            gender rights, gender-based violence and law enforcement domain at
            the National Mission for Empowerment of Women. She contributed to
            the work leading to the 2013 workplace sexual harassment law and
            the 2017 maternity benefit amendment.

            <br />
            <br />

            Today, the practice works across India with people who experience
            those protections from different positions. An employee needs to
            know where to turn. A Presiding Officer needs the authority and
            preparation to conduct an inquiry. An employer needs to understand
            what action follows a recommendation. All three perspectives
            inform how we advise.
          </p>

        </div>
      </div>

      {/* RESPONSIVE IMAGE */}
      {/* RESPONSIVE IMAGE */}
<div
  className="
    relative
    mx-auto
    w-full
    max-w-[1920px]
    pointer-events-none
    mt-8
    sm:mt-10
    md:mt-12
    lg:mt-[-60px]
    xl:mt-[-100px]
    2xl:mt-[-140px]
  "
>
  {/* MOBILE IMAGE */}
  <Image
    src={aboutmobile}
    alt="Cohere workplace illustration"
    className="block w-full h-auto object-contain sm:hidden"
  />

  {/* TABLET AND DESKTOP IMAGE */}
  <Image
    src={vector}
    alt="Cohere workplace illustration"
    className="
      hidden
      w-full
      h-auto
      object-contain
      sm:block
    "
  />
</div>

    </section>
  );
}