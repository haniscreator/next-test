import { fetchAPI } from "@/lib/api";
import Footer from "@/components/home/Footer";

export const metadata = {
  title: "ข่าวสารและบทความ | Investree",
  description: "ข่าวสารและบทความที่เป็นประโยชน์สำหรับ SME และนักลงทุน",
};

export default async function NewsListPage() {
  // ✅ Fetch from Strapi with image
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

  // ✅ Helper for image URL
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
          Hero Banner
      ======================= */}
      <section
        className="relative text-center py-[120px] md:py-[150px] bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: "url('/images/news-hero-bg.png')" }}
      >
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 container text-white">
          <h1 className="text-[36px] md:text-[48px] font-bold leading-[125%]">
            ข่าวสารและบทความ <br />
            ที่เป็นประโยชน์สำหรับ SME และนักลงทุน
          </h1>

          {/* Tabs */}
          <div className="flex justify-center gap-4 mt-8">
            <button className="btn-green">ข่าวสาร</button>
            <button className="btn-outline text-white border-white hover:bg-white hover:text-investree-navy">
              บทความ
            </button>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="absolute bottom-0 left-0 right-0 bg-investree-navy text-white text-sm md:text-base py-3">
          เพื่อส่งเสริมการเข้าถึงทางการเงินของทุกคน
          <span className="text-investree-green ml-1">ขอข้อมูลเพิ่ม</span>
        </div>
      </section>

      {/* =======================
          Latest Featured News
      ======================= */}
      {latestNews && (
        <section className="section container">
          <h2 className="text-[28px] md:text-[32px] font-bold mb-6 text-investree-black">
            ข่าวเด่น
          </h2>

          <div className="grid md:grid-cols-2 gap-8 items-center bg-investree-grayBg rounded-2xl shadow-card p-6">
            {/* ✅ Dynamic Cloudinary Image */}
            <img
              src={getImageUrl(latestNews.image)}
              alt={latestNews.title}
              className="rounded-xl w-full h-[220px] md:h-[260px] object-cover"
            />

            <div>
              <h3 className="text-[20px] md:text-[22px] font-semibold text-investree-black leading-[140%]">
                {latestNews.title}
              </h3>
              <p className="text-[16px] text-gray-600 mt-2">
                {new Date(latestNews.releaseDate).toLocaleDateString("th-TH", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              <p className="mt-4 text-[18px] text-investree-black font-light leading-[150%]">
                {latestNews.description}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* =======================
          All News
      ======================= */}
      <section className="section container">
        <h2 className="text-[28px] md:text-[32px] font-bold mb-6 text-investree-black">
          ข่าวทั้งหมด
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {allNews.map((item) => (
            <div
              key={item.id}
              className="bg-investree-grayBg rounded-2xl shadow-card overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={getImageUrl(item.image)}
                alt={item.title}
                className="w-full h-[180px] object-cover"
              />
              <div className="p-4">
                <p className="text-sm text-gray-600 mb-2">
                  {new Date(item.releaseDate).toLocaleDateString("th-TH", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                <h3 className="text-[16px] font-normal leading-[150%] text-investree-black line-clamp-3">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
