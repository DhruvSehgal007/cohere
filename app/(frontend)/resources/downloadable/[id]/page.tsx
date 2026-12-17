import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Download } from "lucide-react";
import AdvisoryPdfButton from "@/components/common/AdvisoryPdfButton";
import { resourceFileUrl } from "@/utils/advisories";
import { getResource } from "@/utils/modules/advisories";
import { resourceUsePolicy } from "@/utils/resourceUsePolicy";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const resource = await getResource((await params).id);
  return { title: resource ? `${resource.title} | Cohere Consultants` : "Resources | Cohere Consultants" };
}

export default async function ResourcePage({ params }: Props) {
  const { id } = await params;
  const resource = await getResource(id);
  if (!resource) notFound();

  return (
    <article className="min-h-screen bg-white pb-16 pt-24 sm:pt-32 md:pb-24 lg:pt-40">
      <div className="container-custom">
        <Link href="/resources/downloadable" className="mb-6 inline-block font-semibold text-[#286567] hover:underline">Back to Resources</Link>
        {resource.image && (
          <div className="relative mb-8 aspect-video max-h-[400px] w-full overflow-hidden rounded-[20px] bg-white shadow-sm">
            <Image src={resourceFileUrl(id, resource.image.id)} alt="" fill sizes="100vw" unoptimized className="object-contain" />
          </div>
        )}
        <h1 className="mb-6 font-avenir text-[32px] font-bold leading-[1.1] text-[#0D1E1E] sm:text-[36px] md:text-[42px] lg:text-[52px]">
          {resource.title}
        </h1>
        <p className="whitespace-pre-line font-nunito-sans leading-relaxed tracking-[0.04em] text-[#0D1E1E] lg:text-lg">
          {resource.description}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {resource.documents.map((file) => (
            <AdvisoryPdfButton key={file.id} url={resourceFileUrl(id, file.id)} title={file.name} className="inline-flex items-center gap-2 rounded-lg bg-[#286567] px-4 py-3 font-semibold text-white hover:bg-[#1c4447]">
              <Download size={18} aria-hidden="true" />
              {file.label.replace(/^View\b/i, "Download")}
            </AdvisoryPdfButton>
          ))}
        </div>
        <section className="mt-10 space-y-3 border-t border-[#439897]/20 pt-6 font-nunito-sans text-sm leading-relaxed text-[#5B5B5B]">
          <h2 className="font-avenir text-lg font-bold text-[#0D1E1E]">Download and Use Policy</h2>
          <p>{resourceUsePolicy}</p>
          {resource.source && <p>{resource.source}</p>}
        </section>
      </div>
    </article>
  );
}
