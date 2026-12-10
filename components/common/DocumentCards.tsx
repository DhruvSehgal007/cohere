import Image from "next/image";
import Link from "next/link";
import type { AdvisorySummary } from "@/utils/advisories";

type Props = {
  entries: AdvisorySummary[];
  heading: string;
  basePath: string;
  fileUrl: (id: string, file: string) => string;
  emptyMessage: string;
};

export default function DocumentCards({ entries, heading, basePath, fileUrl, emptyMessage }: Props) {
  return (
    <main className="bg-white pb-16 pt-24 sm:pt-32 md:pb-24 lg:pt-40">
      <div className="container-custom">
        <h1 className="mb-10 font-avenir text-[32px] font-bold text-[#0D1E1E] sm:text-[36px] md:text-[40px]">
          {heading}
        </h1>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {entries.map((item) => (
            <Link
              key={item.id}
              href={`${basePath}/${item.id}`}
              className="group flex flex-col gap-5 rounded-[16px] border border-[#ededed] bg-white p-6 shadow-sm transition-all duration-300 first:bg-[#254f55] hover:-translate-y-1 hover:bg-[#254f55] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#439897] sm:p-7"
            >
              <div>
                <h2 className="font-avenir text-lg font-bold leading-snug text-[#0D1E1E] group-first:text-white group-hover:text-white lg:text-xl">
                  {item.title}
                </h2>
                <p className="mt-3 line-clamp-5 font-nunito-sans leading-relaxed text-[#5B5B5B] group-first:text-white/90 group-hover:text-white/90">
                  {item.description}
                </p>
              </div>
              {item.imageId && (
                <div className="relative mt-auto aspect-video w-full overflow-hidden rounded-xl bg-white">
                  <Image
                    src={fileUrl(item.id, item.imageId)}
                    alt=""
                    fill
                    unoptimized
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-contain"
                  />
                </div>
              )}
            </Link>
          ))}
        </div>
        {!entries.length && <p>{emptyMessage}</p>}
      </div>
    </main>
  );
}
