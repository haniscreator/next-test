interface BlogFilterListProps {
    blogs: any[];
    categories: any[];
    activeCategory: string;
    setActiveCategory: (cat: string) => void;
    getImageUrl: (image: any) => string;
  }
  
  export default function BlogFilterList({
    blogs,
    categories,
    activeCategory,
    setActiveCategory,
    getImageUrl,
  }: BlogFilterListProps) {
    // ✅ Filtered blogs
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
  
        {/* Filter */}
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
  
          {categories.map((cat) => (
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
  
        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBlogs.map((blog) => (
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
  
        {filteredBlogs.length === 0 && (
          <p className="text-center text-gray-500 mt-8">
            ไม่พบบทความในหมวดหมู่นี้
          </p>
        )}
      </section>
    );
  }
  