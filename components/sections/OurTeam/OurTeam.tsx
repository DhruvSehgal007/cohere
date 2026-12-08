"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image, { type StaticImageData } from "next/image";

import teamMemberLarge from "@/assets/images/OurTeam/Team-member-large.png";
import teamMember from "@/assets/images/OurTeam/team-member.png";
import sidePortrait from "@/assets/images/OurTeam/team-member-old.png";
import devikaPortrait from "@/assets/images/OurTeam/Devika Singh.jpeg";
import devikaExtended from "@/assets/images/OurTeam/Dr.DevikaSingh-extend.png";
import shivakamiPortrait from "@/assets/images/OurTeam/Shivakami Ravichandran.jpeg";
import shivakamiExtended from "@/assets/images/OurTeam/Shivakami Ravichandran-extend.png";
import sairekhaPortrait from "@/assets/images/OurTeam/SairekhaSureshkumar.jpeg";
import sairekhaExtended from "@/assets/images/OurTeam/SairekhaSureshkumar-extend.png";
import ayushiPortrait from "@/assets/images/OurTeam/Ayushi Agarwal.jpg";
import ayushiExtended from "@/assets/images/OurTeam/Ayushi Agarwal-extend-transparent.png";
import pushkarPortrait from "@/assets/images/OurTeam/Dr.-Pushkar-Singh.jpg";
import pushkarExtended from "@/assets/images/OurTeam/Dr.-Pushkar-Singh-extend.png";
import ankitaPortrait from "@/assets/images/OurTeam/AnkitaSharma.png";
import ankitaExtended from "@/assets/images/OurTeam/AnkitaSharma_extend-transparent.png";
import arjunPortrait from "@/assets/images/OurTeam/ArjunDSingh.webp";
import arjunExtended from "@/assets/images/OurTeam/ArjunDSingh-extend-transparent.png";
import shrutiPortrait from "@/assets/images/OurTeam/ShrrutiGarg.webp";
import shrutiExtended from "@/assets/images/OurTeam/ShrrutiGarg-extend-transparent.png";

export type Expert = {
  name: string;
  role: string;
  bio: string;
  largeImage: StaticImageData;
  cardImage: StaticImageData;
  avatarImage: StaticImageData;
  socialLinks?: {
    platform: "Facebook" | "Twitter" | "Instagram";
    href: string;
  }[];
};

export const experts: Expert[] = [
  {
    name: "Dr. Devika Singh ",
    role: "Founding Partner and Lead Legal Consultant",
    bio: "An advocate registered with the Bar Council of Delhi, Dr. Singh is also on the rolls of solicitors of England and Wales and is a trained mediator. She holds a doctorate from Vrije Universiteit Amsterdam and a master’s in law from King’s College London. Her government and policy work informs her practice as an External Member and her teaching on workplace investigations, gender rights and fair procedure.",
    largeImage: devikaExtended,
    cardImage: devikaPortrait,
    avatarImage: devikaPortrait,
  },
  {
    name: "Shivakami Ravichandran ",
    role: "Practice Head, South India",
    bio: "Known as Shibi, Shivakami is an advocate and trained Transactional Analysis counsellor. Her postgraduate work at the University of Warwick examined the Vishaka judgment. She serves as an External Member and advises on anti-harassment and anti-bullying policies, disciplinary processes and gender sensitisation.",
    largeImage: shivakamiExtended,
    cardImage: shivakamiPortrait,
    avatarImage: shivakamiPortrait,
  },
  {
    name: "Sairekha Sureshkumar ",
    role: "Practice Head, Western India",
    bio: "An advocate with a background in corporate law and alternative dispute resolution, Sairekha serves on ICs and trains employers on harassment, diversity and inclusion. Her work on inclusion also extends to advocacy for people living with type 1 diabetes in workplaces and educational institutions.",
    largeImage: sairekhaExtended,
    cardImage: sairekhaPortrait,
    avatarImage: sairekhaPortrait,
  },
  {
    name: "Ayushi Agarwal ",
    role: "Lead PoSH Enabler, Hyderabad",
    bio: "Ayushi is an advocate with experience in litigation, arbitration and conciliation. She serves as an External Member and trains employees, managers and ICs. Her work also includes disability rights advocacy and pro bono support for women and children.",
    largeImage: ayushiExtended,
    cardImage: ayushiPortrait,
    avatarImage: ayushiPortrait,
  },
  {
    name: "Dr. Pushkar Singh",
    role: "Founding Partner and Medical Expert",
    bio: "Dr. Pushkar Singh has been working since 2006 in the field promoting his understanding of Gender, Gender equity, Gender equality, Communications and all related issues. He is an alumni of the Armed Forces Medical College from where he completed his MBBS In 1976 and then did his post-graduation in Public Health from there in 1987. He served in the Indian Armed Forces for 30 years till 2006 and thereafter joined the United Nations office of Drugs and Crime as the North East Coordinator in 2006 at Shillong, India.",
    largeImage: pushkarExtended,
    cardImage: pushkarPortrait,
    avatarImage: pushkarPortrait,
  },
  {
    name: "Dr. Rashmi Saxena Rudainwal",
    role: "Founding Partner and Gender Specialist",
    bio: "Dr. Rashmi Saxena Rudainwal has been working since 2007 in the field of gender diversity, equality, equity and parity and has developed training modules on gender issues for various institutions. She is an alumnus of the GSVM Medical College, Kanpur from where she completed her MBBS in 1978. She specialized in Ophthalmology from the Armed Forces Medical College in 1987. In the last 36 years she has worked in the Ministry of Health Oman, the Indian Armed Forces and in the United Nations in Trinidad & Tobago. At present she is an Independent Consultant in Ophthalmology, HIV/AIDS and Drug Addiction and a social activist on child and gender issues.",
    largeImage: teamMemberLarge,
    cardImage: teamMember,
    avatarImage: sidePortrait,
  },
  {
    name: "Gowri Advani ",
    role: "Governance and Compliance Lead",
    bio: "",
    largeImage: teamMemberLarge,
    cardImage: teamMember,
    avatarImage: sidePortrait,
  },
  {
    name: "Reshmi Menon",
    role: "Lead Manager, Business and Training",
    bio: "",
    largeImage: teamMemberLarge,
    cardImage: teamMember,
    avatarImage: sidePortrait,
  },
  {
    name: "Ankita Sharma",
    role: "Advocate — PoSH Enabler, NCR",
    bio: "",
    largeImage: ankitaExtended,
    cardImage: ankitaPortrait,
    avatarImage: ankitaPortrait,
  },
  {
    name: "Arjun D Singh",
    role: "Advocate — Independent Legal Practitioner, Supreme Court",
    bio: "",
    largeImage: arjunExtended,
    cardImage: arjunPortrait,
    avatarImage: arjunPortrait,
  },
  {
    name: "Shruti Garg ",
    role: "Creative Head and Training Support",
    bio: "",
    largeImage: shrutiExtended,
    cardImage: shrutiPortrait,
    avatarImage: shrutiPortrait,
  },
];

const cardVariants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 24 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -24 }),
};

const avatarVariants = {
  enter: (direction: number) => ({ x: `${direction * 100}%`, opacity: 0 }),
  center: { x: "0%", opacity: 1 },
  exit: (direction: number) => ({ x: `${direction * -100}%`, opacity: 0 }),
};

export function OurTeam() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const count = experts.length;
  const current = experts[active]!;

  const go = useCallback(
    (step: number) => {
      setDirection(step);
      setActive((index) => (index + step + count) % count);
    },
    [count],
  );

  function select(index: number) {
    setDirection((index - active + count) % count <= count / 2 ? 1 : -1);
    setActive(index);
  }

  function renderAvatar(offset: number) {
    const index = (active + offset + count) % count;
    const person = experts[index]!;
    return (
      <button
        key={offset}
        type="button"
        onClick={() => select(index)}
        aria-label={`Show ${person.name}`}
        className="group relative h-[64px] w-[64px] shrink-0 overflow-hidden rounded-full bg-[#e5e5e5] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#439897] md:h-[clamp(74px,8.4vw,136px)] md:w-[clamp(74px,8.4vw,136px)]"
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.span
            key={person.name}
            custom={direction}
            variants={avatarVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={person.avatarImage}
              alt={person.name}
              fill
              sizes="(max-width: 767px) 64px, (min-width: 1620px) 136px, 8.4vw"
              className="object-cover object-top grayscale transition duration-300 group-hover:grayscale-0"
            />
          </motion.span>
        </AnimatePresence>
      </button>
    );
  }

  return (
    <section
      aria-label="Our experts"
      aria-roledescription="carousel"
      className="relative isolate w-full overflow-hidden bg-white"
    >
      <style>{`
        .our-team-name-track {
          display: flex;
          width: max-content;
          animation: our-team-name-scroll 32s linear infinite;
        }
        @keyframes our-team-name-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .our-team-portrait {
          mask-image: linear-gradient(to bottom, black 62%, transparent 97%),
            linear-gradient(to right, transparent, black 5%, black 95%, transparent);
          mask-composite: intersect;
        }
        .our-team-name-track { animation: none; }
        }
      `}</style>

      <div className="relative w-full pb-10 pt-[112px] md:min-h-[var(--team-stage-height)] md:pt-0 md:[--team-stage-height:clamp(480px,53.3vw,860px)]">
        {/* Oversized type sits behind the portrait and extends beyond the viewport. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[240px] z-0 select-none overflow-hidden md:top-[calc(var(--team-stage-height)*0.42)]"
        >
          <div key={current.name} className="our-team-name-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0">
                {[0, 1].map((repeat) => (
                  <span
                    key={repeat}
                    className="shrink-0 whitespace-nowrap px-[3vw] font-avenir text-[76px] font-extrabold uppercase leading-none tracking-[-0.025em] text-[#acd2d3] md:text-[clamp(90px,10.5vw,170px)]"
                  >
                    {current.name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Keep the foreground aligned with the site's content container at every zoom level. */}
        <div className="relative md:mx-auto md:w-full md:max-w-[1600px] md:pt-[calc(var(--team-stage-height)*0.585)]">
          <div className="relative z-20 mx-auto w-[86%] md:absolute md:left-[clamp(15px,3vw,50px)] md:top-[calc(var(--team-stage-height)*0.28)] md:w-auto md:max-w-[30%]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={`role-${active}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="font-nunito-sans text-[18px] font-bold leading-[1.3] tracking-[0.04em] text-[#ffb449] md:text-[clamp(18px,2vw,32px)]"
              >
                {current.role}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Main grayscale cutout. */}
          <div className="relative z-10 mx-auto mt-5 h-[340px] w-[270px] md:absolute md:left-1/2 md:top-[calc(var(--team-stage-height)*0.14)] md:mt-0 md:h-[calc(var(--team-stage-height)*0.7)] md:w-[30%] md:-translate-x-1/2">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={`portrait-${active}`}
                custom={direction}
                variants={cardVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25 }}
                className="absolute inset-0"
              >
                <Image
                  src={current.largeImage}
                  alt={`${current.name}, ${current.role}`}
                  fill
                  preload
                  sizes="(max-width: 767px) 270px, (min-width: 1600px) 480px, 30vw"
                  className="object-contain object-top grayscale"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* The baseline passes through the centers of the circular portraits. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[calc(var(--team-stage-height)*0.865)] z-0 hidden h-[2px] w-screen -translate-x-1/2 bg-[#d7d7d7] md:block"
          />
          <div className="absolute left-[clamp(15px,3vw,50px)] right-[clamp(15px,3vw,50px)] top-[calc(var(--team-stage-height)*0.865)] z-20 hidden -translate-y-1/2 items-center justify-between md:flex">
            <div className="flex gap-[clamp(24px,4.8vw,78px)]">
              {[-2, -1].map(renderAvatar)}
            </div>
            <div className="flex gap-[clamp(24px,4.8vw,78px)]">
              {[1, 2].map(renderAvatar)}
            </div>
          </div>

          {/* Foreground profile card overlaps the large portrait. */}
          <div className="relative z-30 mx-auto -mt-[104px] w-[86%] max-w-[380px] md:mt-0 md:w-[clamp(280px,25.5%,408px)] md:max-w-none">
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.article
                key={`card-${active}`}
                custom={direction}
                variants={cardVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25 }}
                aria-live="polite"
                className="relative rounded-[12px] bg-white px-5 pb-6 pt-4 shadow-[0_4px_24px_rgba(37,136,142,0.22)] md:rounded-[clamp(8px,1vw,16px)] md:px-[6.5%] md:pb-[6%] md:pt-[5%]"
              >
                <div className="flex items-start gap-3 md:gap-[clamp(6px,0.7vw,12px)]">
                  <div className="relative -mt-8 h-[100px] w-[100px] shrink-0 overflow-hidden rounded-[10px] bg-[#eeeeee] md:-mt-[14%] md:h-[clamp(68px,7.6vw,122px)] md:w-[clamp(68px,7.6vw,122px)]">
                    <Image
                      src={current.cardImage}
                      alt=""
                      fill
                      sizes="(max-width: 767px) 100px, (min-width: 1605px) 122px, 7.6vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-avenir text-[17px] font-extrabold leading-tight text-black md:text-[clamp(11px,1.25vw,20px)]">
                      {current.name}
                    </h2>
                    <p className="mt-0.5 font-nunito-sans text-[11px] leading-[1.4] tracking-[0.04em] text-[#666] md:text-[clamp(8px,0.85vw,14px)]">
                      {current.role}
                    </p>
                    <div className="mt-2 flex items-center gap-4 text-black md:mt-[0.5vw] md:gap-[1.2vw]">
                      {(["Facebook", "Twitter", "Instagram"] as const).map(
                        (platform) => {
                          const icon = (
                            <i
                              className={`fa-brands ${platform === "Facebook" ? "fa-facebook-f" : platform === "Twitter" ? "fa-twitter" : "fa-instagram"}`}
                            />
                          );
                          const social = current.socialLinks?.find(
                            (link) => link.platform === platform,
                          );
                          return social ? (
                            <a
                              key={platform}
                              href={social.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${current.name} on ${platform}`}
                              className="text-[14px] hover:opacity-60 md:text-[clamp(10px,1.2vw,18px)]"
                            >
                              {icon}
                            </a>
                          ) : (
                            <span
                              key={platform}
                              aria-hidden="true"
                              className="text-[14px] md:text-[clamp(10px,1.2vw,18px)]"
                            >
                              {icon}
                            </span>
                          );
                        },
                      )}
                    </div>
                  </div>
                </div>
                {current.bio && (
                  <p className="mt-4 font-nunito-sans text-[12px] leading-[1.5] tracking-[0.025em] text-[#2e262e] md:mt-[1.6vw] md:text-[clamp(12px,0.95vw,15px)] md:leading-[1.4]">
                    {current.bio}
                  </p>
                )}
              </motion.article>
            </AnimatePresence>

            <div className="relative z-40 -mt-3 ml-auto mr-[6.5%] flex h-9 w-[110px] items-center rounded-[5px] bg-[#ffbd58] shadow-[0_4px_12px_rgba(220,160,60,0.2)] md:w-[clamp(110px,8.5vw,136px)]">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous expert"
                className="flex h-full flex-1 items-center justify-center text-white transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-[#024948]"
              >
                <svg
                  viewBox="0 0 32 20"
                  aria-hidden="true"
                  className="h-[65%] w-[70%]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M30 10H3m8-8-8 8 8 8" />
                </svg>
              </button>
              <span aria-hidden="true" className="h-[55%] w-px bg-[#e59728]" />
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next expert"
                className="flex h-full flex-1 items-center justify-center text-white transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-[#024948]"
              >
                <svg
                  viewBox="0 0 32 20"
                  aria-hidden="true"
                  className="h-[65%] w-[70%]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M2 10h27m-8-8 8 8-8 8" />
                </svg>
              </button>
            </div>
          </div>

          <div className="relative z-20 mx-auto mt-10 flex w-[86%] flex-wrap justify-center gap-4 md:hidden">
            {[-2, -1, 1, 2].map(renderAvatar)}
          </div>
        </div>
      </div>
    </section>
  );
}
