interface FeaturedBlogProps {
    featuredBlog: any;
    getImageUrl: (image: any) => string;
  }
  
  export default function FeaturedBlog({ featuredBlog, getImageUrl }: FeaturedBlogProps) {
    if (!featuredBlog) return null;
  
    return (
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
              {new Date(featuredBlog.releaseDate).toLocaleDateString("th-TH", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>
      </section>
    );
  }
  