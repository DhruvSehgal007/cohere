import { getBlogSummaries } from "@/utils/modules/blogs";
import BlogHero from "@/components/sections/BlogSections/BlogHero";
import FeaturedSlider from "@/components/sections/BlogSections/FeaturedSlider";
import LatestInsights from "@/components/sections/BlogSections/LatestInsights";
import Supportresources from "@/components/sections/BlogSections/Supportresources";

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const blogs = await getBlogSummaries();
  const featured = blogs.filter((blog) => blog.featured).map(({ slug, title, description }) => ({ slug, title, description }));
  return (
    <main className="min-h-screen bg-white">
      <BlogHero />
      {featured.length > 0 && <FeaturedSlider featuredArticles={featured} />}
      <LatestInsights blogs={blogs} />
      <Supportresources />
    </main>
  );
}
