
"use client";

import Image from "next/image";
import newsImage from "@/assets/images/Keepitright/Inthenews-card.png";
import newsImageTwo from "@/assets/images/Resources/CohereInTheNewsTwo.png";
import newsImageThree from "@/assets/images/Resources/CohereInTheNewsThree.png";

const newsCards = [
  {
    id: 1,
    title: "Bar & Bench • Workplace inquiries during lockdown",
    description:
      "A legal column examining how committees can approach sexual harassment inquiries when participants cannot meet in person.",
    image: newsImage,
    featured: true,
  },
  {
    id: 2,
    title: "Femina • Addressing online sexual harassment",
    description:
      "A profile of Shivakami Ravichandran’s work on harassment in digital spaces.",
    image: newsImageTwo,
    featured: false,
  },
  {
    id: 3,
    title: "Mint • Sexual harassment in the virtual office",
    description:
      "Reporting on how unwelcome conduct can follow people into remote work.",
    image: newsImageThree,
    featured: false,
  },
];

export default function Inthenews() {
  return (
    <section id="news" className="pb-16 sm:pb-16 md:pb-24 lg:pb-24">
      <div className="container-custom px-4 sm:px-6">

        {/* ================= TOP CONTENT ================= */}
        <div className="mb-10">
        <div className="flex flex-col gap-3 md:gap-10 md:flex-row md:items-end md:justify-between">

          <div className="w-full md:w-1/2">
            <div className="inline-flex items-center bg-[#439897] px-3 py-2 rounded-tr-[8px] rounded-br-[8px]">
            <span className="Uppercase font-avenir text-[12px] sm:text-[14px] uppercase tracking-[0.2px] text-white uppercase">
              Cohere in the News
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
                lg:max-w-[360px]
                text-[32px]
                sm:text-[36px]
                md:text-[40px]
              "
            >
              Our Expertise in the Conversation
            </h2>
          </div>

          <p
            className="
              w-full
              font-nunito-sans
              leading-6
              text-[#5B5B5B]
              sm:leading-7
              md:w-1/2
              lg:max-w-[530px]
              text-left
              md:text-right
              lg:text-right
              text-[16px]
              sm:text-[16px]
              md:text-[16px]
              lg:text-[18px]
            "
          >
            Explore Cohere's latest media features, expert commentary, publications, interviews, and speaking engagements. Discover our perspectives on PoSH, workplace investigations, employment law, compliance, and building safer, more inclusive workplaces.
          </p>

        </div>
      </div>
        {/* ================= NEWS CARDS ================= */}
        <div
          className="
            mt-12
            group/news
            grid
            grid-cols-1
            justify-items-center
            gap-5
            md:grid-cols-2
            xl:grid-cols-3
            xl:gap-6
          "
        >
          {newsCards.map((card) => (
            <article
              key={card.id}
              data-featured={card.featured}
              className="
                group
                relative
                isolate
                flex
                h-full
                w-full
                max-w-[484px]
                flex-col
                overflow-hidden
                rounded-[12px]
                bg-white
                p-5
                shadow-[0_2px_6px_rgba(0,0,0,0.12)]
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-[0_8px_20px_rgba(0,0,0,0.12)]
              "
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[#439897] to-[#2E262E] transition-opacity duration-300 motion-reduce:transition-none ${
                  card.featured
                    ? "opacity-100 [@media(hover:hover)]:group-has-[article[data-featured=false]:hover]/news:opacity-0"
                    : "opacity-0 group-hover:opacity-100"
                }`}
              />

              {/* CARD IMAGE */}
              <div className="relative aspect-[1.53] w-full overflow-hidden rounded-[8px]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 484px"
                />
              </div>

              {/* CARD TITLE */}
              <h3
                className={`
                  mt-5
                  font-avenir
                  text-[18px]
                  font-extrabold
                  leading-[1.3]
                  transition-colors duration-300 motion-reduce:transition-none
                  lg:text-[20px]
                  ${
                    card.featured
                      ? "text-white [@media(hover:hover)]:group-has-[article[data-featured=false]:hover]/news:text-[#101C1C]"
                      : "text-[#101C1C] group-hover:text-white"
                  }
                `}
              >
                {card.title}
              </h3>

              {/* CARD DESCRIPTION */}
              <p
                className={`
                  mt-5
                  font-nunito-sans
                  text-[15px]
                  font-normal
                  leading-[1.6]
                  transition-colors duration-300 motion-reduce:transition-none
                  lg:text-[16px]
                  ${
                    card.featured
                      ? "text-white [@media(hover:hover)]:group-has-[article[data-featured=false]:hover]/news:text-[#5B5B5B]"
                      : "text-[#5B5B5B] group-hover:text-white"
                  }
                `}
              >
                {card.description}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
