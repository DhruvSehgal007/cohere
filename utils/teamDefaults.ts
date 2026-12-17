import type { StaticImageData } from "next/image";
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
  largeImage: StaticImageData | string;
  cardImage: StaticImageData | string;
  avatarImage: StaticImageData | string;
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
