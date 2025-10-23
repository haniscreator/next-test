import { fetchAPI } from "@/lib/api";
import Footer from "@/components/home/Footer";
import HeroSection from "@/components/news-list/HeroSection";
import FeaturedNews from "@/components/news-list/FeaturedNews";
import AllNewsList from "@/components/news-list/AllNewsList";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "ข่าวสารและบทความ | Investree",
  description: "ข่าวสารและบทความที่เป็นประโยชน์สำหรับ SME และนักลงทุน",
};

// ✅ Define a type for Strapi news
interface NewsImage {
  url: string;
  formats?: {
    small?: { url: string };
    medium?: { url: string };
    large?: { url: string };
  };
}

interface NewsItem {
  id: number;
  title: string;
  description?: string;
  releaseDate: string;
  isFeatured?: boolean;
  image?: NewsImage;
}

export default async function NewsListPage() {
  // ✅ Fetch typed data
  const newsData = (await fetchAPI("/newses?populate=image")) as NewsItem[];

  if (!newsData || newsData.length === 0) {
    return (
      <main className="section container text-center text-gray-500">
        ไม่พบข่าวสารในขณะนี้
      </main>
    );
  }

  // ✅ Filter featured news
  const featuredNews = newsData
    .filter((item: NewsItem) => item.isFeatured)
    .sort(
      (a: NewsItem, b: NewsItem) =>
        new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
    );

  const latestNews = featuredNews[0] || null;

  // ✅ All news (including featured)
  const allNews = [...newsData].sort(
    (a: NewsItem, b: NewsItem) =>
      new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
  );

  // ✅ Helper function for image
  const getImageUrl = (image: NewsImage | undefined): string => {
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
      <FeaturedNews latestNews={latestNews} getImageUrl={getImageUrl} />
      <AllNewsList allNews={allNews} getImageUrl={getImageUrl} />
      <Footer />
    </main>
  );
}
