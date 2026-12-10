import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import AdvisoryPdfButton from "@/components/common/AdvisoryPdfButton";
import type { AdvisoryEntry } from "@/utils/advisories";
import { documentFileUrl, documentSections } from "@/utils/documentSections";

export default function PdfDocumentDetail({ entry, section }: { entry: AdvisoryEntry; section: "advisories" | "judgments" }) {
  const { plural, publicPath } = documentSections[section];
  return (
    <article className="min-h-screen bg-white pb-16 pt-24 sm:pt-32 md:pb-24 lg:pt-40">
      <div className="container-custom">
        <Link href={publicPath} className="mb-6 inline-block font-semibold text-[#286567] hover:underline">Back to {plural}</Link>
        {entry.image && (
          <div className="relative mb-8 aspect-video max-h-[400px] w-full overflow-hidden rounded-[20px] bg-white shadow-sm">
            <Image src={documentFileUrl(section, entry.id, entry.image.id)} alt="" fill sizes="100vw" unoptimized className="object-contain" />
          </div>
        )}
        <h1 className="mb-6 font-avenir text-[32px] font-bold leading-[1.1] text-[#0D1E1E] sm:text-[36px] md:text-[42px] lg:text-[52px]">
          {entry.title}
        </h1>
        {entry.source && <p className="mb-5 font-nunito-sans text-[#286567]">{entry.source}</p>}
        <p className="whitespace-pre-line font-nunito-sans leading-relaxed tracking-[0.04em] text-[#0D1E1E] lg:text-lg">
          {entry.description}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {entry.documents.map((file) => (
            <AdvisoryPdfButton key={file.id} url={documentFileUrl(section, entry.id, file.id)} title={file.name} className="inline-flex items-center gap-2 rounded-lg bg-[#286567] px-4 py-3 font-semibold text-white hover:bg-[#1c4447]">
              <ExternalLink size={18} aria-hidden="true" />
              {file.label.replace(/^Download\b/i, "View")}
            </AdvisoryPdfButton>
          ))}
        </div>
      </div>
    </article>
  );
}
