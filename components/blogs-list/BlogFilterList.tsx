"use client";
import { useState } from "react";
import Image from "next/image";

export const dynamic = "force-dynamic";

// ✅ Define interfaces for props
interface BlogImage {
  url: string;
  formats?: {
    small?: { url: string };
    medium?: { url: string };
    large?: { url: string };
  };
}

interface BlogCategory {
  id: number;
  name: string;
  documentId: string;
}

interface Blog {
  id: number;
  title: string;
  releaseDate: string;
  image?: BlogImage;
  blog_category?: BlogCategory;
}

interface BlogFilterListProps {
  blogs: Blog[];
  categories: BlogCategory[];
}

export default function BlogFilterList({ blogs, categories }: BlogFilterListProps) {
  const [activeCategory, setActiveCategory] = useState("all");

  // ✅ define helper here
  const getImageUrl = (image?: BlogImage): string => {
    if (!image) return "/images/news-1.png";
    return (
      image.formats?.medium?.url ||
      image.formats?.small?.url ||
      image.url ||
      "/images/news-1.png"
    );
  };

  // ✅ filter blogs by category
  const filteredBlogs =
    activeCategory === "all"
      ? blogs
      : blogs.filter(
          (b) =>
            b.blog_category?.documentId &&
            b.blog_category.documentId === activeCategory
        );

  return (
    <section className="section container">
      <h2 className="text-[28px] md:text-[32px] font-bold mb-6 text-investree-black">
        บทความทั้งหมด
      </h2>

      {/* ✅ Category Buttons */}
      <div className="flex flex-wrap justify-center md:justify-start gap-3 mb-8">
        <button
          onClick={() => setActiveCategory("all")}
          className={`px-4 py-2 rounded-full text-[14px] md:text-[15px] border transition ${
            activeCategory === "all"
              ? "bg-investree-green text-white border-investree-green"
              : "bg-white text-investree-black border-gray-300 hover:bg-gray-100"
          }`}
        >
          บทความทั้งหมด
        </button>

        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.documentId)}
            className={`px-4 py-2 rounded-full text-[14px] md:text-[15px] border transition ${
              activeCategory === cat.documentId
                ? "bg-investree-green text-white border-investree-green"
                : "bg-white text-investree-black border-gray-300 hover:bg-gray-100"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* ✅ Blog Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBlogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-investree-grayBg rounded-2xl shadow-card overflow-hidden hover:shadow-lg transition"
          >
            {/* ✅ Optimized Image */}
            <div className="relative w-full h-[180px]">
              <Image
                src={getImageUrl(blog.image)}
                alt={blog.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority={false}
              />
            </div>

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

      {/* ✅ No Results */}
      {filteredBlogs.length === 0 && (
        <p className="text-center text-gray-500 mt-8">
          ไม่พบบทความในหมวดหมู่นี้
        </p>
      )}
    </section>
  );
}
