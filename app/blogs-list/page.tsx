"use client";

import { useEffect, useState } from "react";
import Footer from "@/components/home/Footer";
import { fetchAPI } from "@/lib/api";

export default function BlogsListPage() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [featuredBlog, setFeaturedBlog] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // ✅ Helper for safe image URL
  function getImageUrl(image: any) {
    if (!image) return "/images/news-1.png";
    return image.url?.startsWith("http")
      ? image.url
      : `${process.env.NEXT_PUBLIC_STRAPI_URL?.replace("/api", "")}${image.url}`;
  }

  // ✅ Fetch blogs + categories
  useEffect(() => {
    async function loadData() {
      try {
        // Include all relations
        const blogsData = await fetchAPI("/blogs?populate=*");
        const categoriesData = await fetchAPI("/blog-categories");

        // Sort blogs by date desc
        const sortedBlogs = blogsData.sort(
          (a: any, b: any) =>
            new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
        );

        setBlogs(sortedBlogs);
        setCategories(categoriesData);
        setFeaturedBlog(sortedBlogs.find((b: any) => b.isFeatured === true));
      } catch (error) {
        console.error("❌ Failed to load blog data", error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  // ✅ Filter by blog_category.documentId
  const filteredBlogs =
    activeCategory === "all"
      ? blogs
      : blogs.filter(
          (b: any) =>
            b.blog_category?.documentId &&
            b.blog_category.documentId === activeCategory
        );

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center text-gray-600">
        กำลังโหลดข้อมูล...
      </main>
    );
  }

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
                {featuredBlog.blog_category && (
                  <span className="px-3 py-1 bg-gray-200 text-investree-navy rounded-full text-xs">
                    {featuredBlog.blog_category.name}
                  </span>
                )}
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
          All Blogs + Category Filter
      ======================= */}
      <section className="section container">
        <h2 className="text-[28px] md:text-[32px] font-bold mb-6 text-investree-black">
          บทความทั้งหมด
        </h2>

        {/* ✅ Dynamic Category Filter */}
        <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-8">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-full text-[14px] md:text-[15px] border ${
              activeCategory === "all"
                ? "bg-investree-green text-white border-investree-green"
                : "bg-white text-investree-black border-gray-300 hover:bg-gray-100"
            } transition`}
          >
            บทความทั้งหมด
          </button>

          {categories.map((cat: any) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.documentId)}
              className={`px-4 py-2 rounded-full text-[14px] md:text-[15px] border ${
                activeCategory === cat.documentId
                  ? "bg-investree-green text-white border-investree-green"
                  : "bg-white text-investree-black border-gray-300 hover:bg-gray-100"
              } transition`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* ✅ Blog Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBlogs.map((blog: any) => (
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
                {blog.blog_category && (
                  <p className="text-xs text-gray-500 mt-1">
                    {blog.blog_category.name}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* No results */}
        {filteredBlogs.length === 0 && (
          <p className="text-center text-gray-500 mt-8">
            ไม่พบบทความในหมวดหมู่นี้
          </p>
        )}
      </section>

      {/* ✅ Footer */}
      <Footer />
    </main>
  );
}
