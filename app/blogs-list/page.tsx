"use client";

import { useEffect, useState } from "react";
import Footer from "@/components/home/Footer";
import { fetchAPI } from "@/lib/api";
import HeroSection from "@/components/blogs-list/HeroSection";
import FeaturedBlog from "@/components/blogs-list/FeaturedBlog";
import BlogFilterList from "@/components/blogs-list/BlogFilterList";

export default function BlogsListPage() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [featuredBlog, setFeaturedBlog] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  function getImageUrl(image: any) {
    if (!image) return "/images/news-1.png";
    return image.url?.startsWith("http")
      ? image.url
      : `${process.env.NEXT_PUBLIC_STRAPI_URL?.replace("/api", "")}${image.url}`;
  }

  useEffect(() => {
    async function loadData() {
      try {
        const blogsData = await fetchAPI("/blogs?populate=*");
        const categoriesData = await fetchAPI("/blog-categories");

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

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center text-gray-600">
        กำลังโหลดข้อมูล...
      </main>
    );
  }

  return (
    <main className="bg-white">
      <HeroSection />
      <FeaturedBlog featuredBlog={featuredBlog} getImageUrl={getImageUrl} />
      <BlogFilterList
        blogs={blogs}
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        getImageUrl={getImageUrl}
      />
      <Footer />
    </main>
  );
}
