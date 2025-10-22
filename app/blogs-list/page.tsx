import Footer from "@/components/home/Footer";
import { fetchAPI } from "@/lib/api";

export const metadata = {
  title: "บทความ | Investree",
  description: "รวมบทความและเนื้อหาด้านธุรกิจสำหรับ SME และนักลงทุน",
};

// ✅ Helper function to get image URL safely
function getImageUrl(image: any) {
  if (!image) return "/images/news-1.png";
  return image.url.startsWith("http")
    ? image.url
    : `${process.env.NEXT_PUBLIC_STRAPI_URL?.replace("/api", "")}${image.url}`;
}

export default async function BlogsListPage() {
  // ✅ Fetch blogs from Strapi
  const blogsData = await fetchAPI("/blogs?populate=image");

  // ✅ Sort featured and regular blogs
  const featuredBlog = blogsData.find((b: any) => b.isFeatured === true);
  const allBlogs = blogsData.sort(
    (a: any, b: any) =>
      new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
  );

  // ✅ Hardcoded categories for now
  const categories = [
    "บทความทั้งหมด",
    "Business Plan",
    "Business Model",
    "Cashflow",
    "Crowdfunding",
    "Financing",
    "SME",
  ];

  return (
    <main className="bg-white">
      {/* =======================
          Hero Banner
      ======================= */}
      <section
        className="relative text-center py-[120px] md:py-[150px] bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: "url('/images/blog-hero-bg.png')" }}
      >
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 container text-white">
          <h1 className="text-[36px] md:text-[48px] font-bold leading-[125%]">
            ข่าวสารและบทความ
          </h1>
          <p className="mt-3 text-[20px] md:text-[22px] font-light text-white/90 max-w-2xl mx-auto">
            ที่เป็นประโยชน์สำหรับ SME และนักลงทุน
          </p>

          <div className="flex justify-center gap-4 mt-6">
            <button className="btn-green">ข่าวสาร</button>
            <button className="btn-outline">บทความ</button>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="absolute bottom-0 left-0 right-0 bg-investree-navy text-white text-sm md:text-base py-3">
          เพื่อส่งเสริมการเข้าถึงทางการเงินของทุกคน
          <span className="text-investree-green ml-1">ขอข้อมูลเพิ่ม</span>
        </div>
      </section>

      {/* =======================
          Featured Blog
      ======================= */}
      {featuredBlog && (
        <section className="section container">
          <h2 className="text-[28px] md:text-[32px] font-bold mb-6 text-investree-black">
            บทความล่าสุด
          </h2>

          <div className="flex flex-col md:flex-row bg-investree-grayBg rounded-2xl overflow-hidden shadow-card">
            <img
              src={getImageUrl(featuredBlog.image)}
              alt={featuredBlog.title}
              className="md:w-1/2 w-full object-cover"
            />
            <div className="p-6 md:w-1/2 flex flex-col justify-center">
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="px-3 py-1 bg-investree-green text-white rounded-full text-xs">
                  บทความ
                </span>
                <span className="px-3 py-1 bg-investree-green text-white rounded-full text-xs">
                  Crowdfunding
                </span>
              </div>
              <h3 className="text-[20px] md:text-[22px] font-medium text-investree-black leading-[150%]">
                {featuredBlog.title}
              </h3>
              <p className="mt-4 text-[16px] text-gray-500">
                {new Date(featuredBlog.releaseDate).toLocaleDateString(
                  "th-TH",
                  { year: "numeric", month: "long", day: "numeric" }
                )}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* =======================
          All Blogs
      ======================= */}
      <section className="section container">
        <h2 className="text-[28px] md:text-[32px] font-bold mb-6 text-investree-black">
          บทความทั้งหมด
        </h2>

        {/* ✅ Category Filter (Static) */}
        <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-8">
          {categories.map((cat, index) => (
            <button
              key={index}
              className={`px-4 py-2 rounded-full text-[14px] md:text-[15px] border ${
                index === 0
                  ? "bg-investree-green text-white border-investree-green"
                  : "bg-white text-investree-black border-gray-300 hover:bg-gray-100"
              } transition`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ✅ Blog Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {allBlogs.map((blog: any) => (
            <div
              key={blog.id}
              className="bg-investree-grayBg rounded-2xl shadow-card overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={getImageUrl(blog.image)}
                alt={blog.title}
                className="w-full h-[180px] object-cover"
              />
              <div className="p-4">
                <p className="text-sm text-gray-600 mb-2">
                  {new Date(blog.releaseDate).toLocaleDateString("th-TH", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                <h3 className="text-[16px] font-normal leading-[150%] text-investree-black line-clamp-3">
                  {blog.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ✅ Footer */}
      <Footer />
    </main>
  );
}
