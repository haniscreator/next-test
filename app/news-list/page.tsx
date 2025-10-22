import { fetchAPI } from "@/lib/api";
import Footer from "@/components/home/Footer";
import HeroSection from "@/components/news-list/HeroSection";
import FeaturedNews from "@/components/news-list/FeaturedNews";
import AllNewsList from "@/components/news-list/AllNewsList";

export const metadata = {
  title: "ข่าวสารและบทความ | Investree",
  description: "ข่าวสารและบทความที่เป็นประโยชน์สำหรับ SME และนักลงทุน",
};

export default async function NewsListPage() {
  // ✅ Fetch from Strapi
  const newsData = await fetchAPI("/newses?populate=image");

  if (!newsData || newsData.length === 0) {
    return (
      <main className="section container text-center text-gray-500">
        ไม่พบข่าวสารในขณะนี้
      </main>
    );
  }

  // ✅ Filter featured news
  const featuredNews = newsData
    .filter((item) => item.isFeatured)
    .sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));

  const latestNews = featuredNews[0] || null;

  // ✅ All news (including featured)
  const allNews = [...newsData].sort(
    (a, b) => new Date(b.releaseDate) - new Date(a.releaseDate)
  );

  // ✅ Helper function for image
  const getImageUrl = (image) => {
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
      {/* =======================
          Hero Section
      ======================= */}
      <HeroSection />

      {/* =======================
          Featured News
      ======================= */}
      <FeaturedNews latestNews={latestNews} getImageUrl={getImageUrl} />

      {/* =======================
          All News
      ======================= */}
      <AllNewsList allNews={allNews} getImageUrl={getImageUrl} />

      {/* =======================
          Footer
      ======================= */}
      <Footer />
    </main>
  );
}
