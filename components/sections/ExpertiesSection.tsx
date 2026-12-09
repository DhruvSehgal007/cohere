import Image from "next/image";
import Link from "next/link";
import ClientLinkedInCard from "@/components/common/ClientLinkedInCard";
import NewsletterForm from "@/components/common/NewsletterForm";

import blogImage from "@/assets/images/Blogs/InnerBlog/bloginner.jpg";
import { getBlogSummaries } from "@/utils/modules/blogs";

const cardClass =
  "flex min-w-0 flex-col overflow-hidden rounded-[24px] border border-[#ECECEC] bg-white shadow-sm";
const cardContentClass = "p-4 md:p-7";
export default async function ExpertiesSection() {
  const [latestBlog] = await getBlogSummaries().catch((error: unknown) => {
    console.error("Load latest blog", error);
    return [];
  });

  return (
    <section className="pb-16 sm:pb-16 md:pb-24 lg:pb-24">
      <div className="container-custom mb-10 px-4 sm:px-6">
        {/* HEADING */}
        {/* HEADING WITH BUTTON */}
<div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 md:mt-4">

  <h2
    className="
      font-avenir
      font-extrabold
      leading-[1.15]
      text-[#101C1C]
      text-[32px]
      sm:text-[36px]
      md:text-[40px]
    "
  >
    Hear from our Experts
  </h2>

  <Link
    href="/blog"
    className="
      inline-flex items-center justify-center
      w-fit shrink-0
      bg-[#FEBC5A]
      hover:bg-[#F5AC40]
      text-[#2E262E]
      font-nunito-sans-extra-bold
      text-[14px] sm:text-[14px]
      px-6 py-3
      rounded-[8px]
      transition-all duration-300
    "
  >
    VIEW ALL BLOGS
  </Link>

</div>

        {/* RESPONSIVE GRID */}
        <div
          className="
            grid
            grid-cols-1
            gap-8
            items-stretch
            sm:grid-cols-2
            xl:grid-cols-3
          "
        >
          <ClientLinkedInCard />

          {latestBlog && (
          <Link
            href={`/blog/${latestBlog.slug}`}
            className={`${cardClass} group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#439897]`}
          >
            <div className={cardContentClass}>
              <p className="mb-2 font-nunito-sans text-sm font-bold text-[#439897]">
                Latest blog
              </p>
              <h3 className="font-nunito-sans text-xl font-bold text-[#2E262E]">
                {latestBlog.title}
              </h3>
              <p className="mt-4 font-nunito-sans text-base leading-relaxed text-[#2E262E] md:text-lg">
                {latestBlog.description}
              </p>
              <span className="mt-5 inline-block font-nunito-sans text-[#666666] group-hover:text-[#024948] group-hover:underline">
                Read article
              </span>
            </div>
            <Image
              src={latestBlog.image || blogImage}
              alt=""
              width={480}
              height={300}
              unoptimized={!!latestBlog.image}
              className="mt-0 aspect-[16/10] w-full shrink-0 object-cover"
            />
          </Link>
          )}

          {/* NEWSLETTER CARD */}
          <div
            className="
              flex
              min-w-0
              flex-col
              rounded-[24px]
              bg-[#FEBC5A]
              p-6
              sm:col-span-2
              xl:col-span-1
            "
          >
            {/* LABEL */}
            <span
              className="
                font-avenir
                text-[18px]
                sm:text-[18px]
                md:text-[20px]
                lg:text-[24px]
                font-bold
                text-black
              "
            >
              Newsletter
            </span>

            {/* HEADING */}
            <h2
              className="
                font-avenir
                text-[32px]
                sm:text-[32px]
                md:text-[34px]
                lg:text-[34px]
                font-bold
                leading-[40px]
                text-black
                max-w-[500px]
              "
            >
              Stay Ahead with Workplace Compliance Insights
            </h2>

            {/* DESCRIPTION */}
            <p
              className="
                mt-4
                font-nunito-sans
                text-[16px]
                sm:text-[16px]
                md:text-[16px]
                lg:text-[16px]
                font-normal
                tracking-[0.04em]
                text-black
              "
            >
              Stay informed with the latest PoSH updates, workplace compliance
              insights, legal developments, expert articles and training
              announcements delivered straight to your inbox.
            </p>

            <NewsletterForm />

            {/* BOTTOM TEXT */}
            <p
              className="
                font-nunito-sans
                text-[16px]
                sm:text-[16px]
                md:text-[16px]
                lg:text-[16px]
                font-normal
                leading-[24px]
                tracking-[0.04em]
                text-black
              "
            >
              By subscribing, you agree to receive periodic emails from Cohere.
              You can unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
