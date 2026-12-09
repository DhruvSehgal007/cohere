import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import EventContent from "@/components/common/EventContent";
import blogHeroImage from "@/assets/images/Blogs/InnerBlog/bloginner.jpg";
import { getBlog, getBlogSummaries } from "@/utils/modules/blogs";

export const dynamic = "force-dynamic";

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getBlog(slug);
  if (!article) notFound();
  const related = (await getBlogSummaries()).filter((blog) => blog.slug !== slug).slice(0, 3);

  return (
    <article className="min-h-screen bg-white pt-24 sm:pt-32 md:pt-36 lg:pt-40 pb-16 md:pb-24">
      <div className="container-custom">
        {/* Hero Banner Image with Rounded Corners */}
        <div className="relative w-full h-[260px] sm:h-[380px] md:h-[400px] lg:h-[400px] rounded-[20px] sm:rounded-[20px] overflow-hidden shadow-sm">
          <Image
            src={article.image || blogHeroImage}
            alt={article.title}
            fill
            sizes="100vw"
            preload
            unoptimized={!!article.image}
            className="object-cover object-center"
          />
        </div>

        {/* Category Badge */}
        <div className="mt-8 md:mt-10 mb-4 inline-flex items-center bg-[#439897] text-white text-[14px] font-avenir font-normal uppercase pl-[6px] pr-[10px] py-[1px] h-[27px] rounded-r-[5px] rounded-l-none shadow-[2px_2px_5px_rgba(0,0,0,0.25)]">
          {article.category}
        </div>

        {/* Article Title */}
        <h1 className="text-[32px] sm:text-[36px] md:text-[42px] lg:text-[52px] xl:text-[64px] font-avenir font-bold text-[#0D1E1E] leading-[1.1] mb-6 md:mb-8">
          {article.title}
        </h1>

        {/* Article Body (Figma: Nunito Sans, Regular 400, Size 20px, Line-height 26px, Letter-spacing 4%) */}
        <div className="space-y-6 md:space-y-7 text-[16px] sm:text-[16px] md:text-[16px] lg:text-[18px] font-nunito-sans font-normal text-[#0D1E1E] leading-[24px] sm:leading-[25px] md:leading-[26px] tracking-[0.04em]">
          <EventContent content={article.content} paragraphs={[]} />
        </div>

        {article.authorName && (
          <div className="mt-10 border-t border-[#439897]/20 pt-5 text-[#0D1E1E]">
            <p className="font-avenir font-bold">{article.authorName}</p>
            {article.authorRole && <p className="font-nunito-sans text-sm text-gray-600">{article.authorRole}</p>}
          </div>
        )}

        {related.length > 0 && (
        <div className="mt-16 sm:mt-20 md:mt-24">
          <h2 className="text-[32px] sm:text-[36px] md:text-[40px] font-avenir font-bold text-[#0D1E1E] leading-[1.22] md:leading-[49px] mb-6 md:mb-8">
            Related Articles
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
            {related.map((blog) => (
              <Link
                key={blog.slug}
                href={`/blog/${blog.slug}`}
                className="group relative flex flex-col justify-between h-[240px] sm:h-[280px] lg:h-[320px] rounded-[16px] sm:rounded-[20px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 bg-white"
              >
                {/* Card Background Image */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src={blog.image || blogHeroImage}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    unoptimized={!!blog.image}
                    alt=""
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>

                <div className="relative z-10 p-4 flex-1" />

                {/* Bottom Pill Badge / Button */}
                <div className="relative z-10 p-3 sm:p-4">
                  <div
                    className="w-full text-center py-2.5 sm:py-3 px-3 rounded-[10px] text-white text-[14px] sm:text-[16px] font-avenir font-bold shadow-md transition-all duration-300 group-hover:shadow-lg"
                    style={{
                      background:
                        "linear-gradient(90deg, #1C4447 0%, #295F63 50%, #1C4447 100%)",
                    }}
                  >
                    {blog.title}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
        )}
      </div>
    </article>
  );
}
