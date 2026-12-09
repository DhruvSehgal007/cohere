import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Download } from "lucide-react";
import { advisoryFileUrl } from "@/utils/advisories";
import { getAdvisory } from "@/utils/modules/advisories";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const advisory = await getAdvisory(id);
  return { title: advisory ? `${advisory.title} | Cohere Consultants` : "Advisory | Cohere Consultants" };
}

export default async function AdvisoryPage({ params }: Props) {
  const { id } = await params;
  const advisory = await getAdvisory(id);
  if (!advisory) notFound();

  return (
    <article className="min-h-screen bg-white pb-16 pt-24 sm:pt-32 md:pb-24 lg:pt-40">
      <div className="container-custom">
        <Link href="/advisories" className="mb-6 inline-block font-semibold text-[#286567] hover:underline">Back to Advisories</Link>
        {advisory.image && (
          <div className="relative mb-8 h-[260px] w-full overflow-hidden rounded-[20px] shadow-sm sm:h-[380px] md:h-[400px]">
            <Image src={advisoryFileUrl(id, advisory.image.id)} alt="" fill sizes="100vw" unoptimized className="object-cover" />
          </div>
        )}
        <h1 className="mb-6 font-avenir text-[32px] font-bold leading-[1.1] text-[#0D1E1E] sm:text-[36px] md:text-[42px] lg:text-[52px]">
          {advisory.title}
        </h1>
        {advisory.source && <p className="mb-5 font-nunito-sans text-[#286567]">{advisory.source}</p>}
        <p className="whitespace-pre-line font-nunito-sans leading-relaxed tracking-[0.04em] text-[#0D1E1E] lg:text-lg">
          {advisory.description}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {advisory.documents.map((file) => (
            <a key={file.id} href={advisoryFileUrl(id, file.id)} download={file.name} className="inline-flex items-center gap-2 rounded-lg bg-[#286567] px-4 py-3 font-semibold text-white hover:bg-[#1c4447]">
              <Download size={18} aria-hidden="true" />
              {file.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
