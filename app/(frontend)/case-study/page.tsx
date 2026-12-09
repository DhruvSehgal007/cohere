// src/app/(frontend)/Anti-Sexual-Harassment/Case-study/page.tsx
import type { Metadata } from "next";
import { CaseStudy } from "@/components/sections/CaseStudySection/CaseStudy";
import Casestudybanner from "@/components/sections/CaseStudySection/Casestudybanner";

import { getCaseStudies } from "@/utils/modules/caseStudies";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Case Study | Anti-Sexual Harassment",
  description:
    "Explore real case studies on compliance updates, workplace investigations, and trauma-informed practice.",
};

export default async function CaseStudyPage() {
  const entries = await getCaseStudies();
  return (
    <>
      <Casestudybanner />
      <CaseStudy entries={entries} />
    </>
  );
}