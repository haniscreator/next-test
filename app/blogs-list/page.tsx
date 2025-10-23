import { fetchAPI } from "@/lib/api";
import Footer from "@/components/home/Footer";
import HeroSection from "@/components/blogs-list/HeroSection";
import FeaturedBlog from "@/components/blogs-list/FeaturedBlog";
import BlogFilterList from "@/components/blogs-list/BlogFilterList";

export const dynamic = "force-dynamic";

// ✅ Define a type-safe interface for image
interface BlogImage {
  url: string;
  formats?: {
    small?: { url: string };
    medium?: { url: string };
    large?: { url: string };
  };
}

export default async function BlogsListPage() {
  const blogsData = await fetchAPI("/blogs?populate=*");
  const categoriesData = await fetchAPI("/blog-categories");

  if (!blogsData || blogsData.length === 0) {
    return (
      <main className="section container text-center text-gray-500">
        ไม่พบบทความในขณะนี้
      </main>
    );
  }

  const sortedBlogs = [...blogsData].sort(
    (a, b) =>
      new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
  );

  const featuredBlog = sortedBlogs.find((b) => b.isFeatured) || sortedBlogs[0];

  // ✅ Now strongly typed parameter
  const getImageUrl = (image: BlogImage | undefined): string => {
    if (!image) return "/images/news-1.png";
    return (
      image.formats?.medium?.url ||
      image.formats?.small?.url ||
      image.url ||
      "/images/news-1.png"
    );
  };

  return (
    <main className="bg-white">
      <HeroSection />
      <FeaturedBlog featuredBlog={featuredBlog} getImageUrl={getImageUrl} />
      <BlogFilterList blogs={sortedBlogs} categories={categoriesData} />
      <Footer />
    </main>
  );
}
