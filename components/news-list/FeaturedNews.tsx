interface FeaturedNewsProps {
    latestNews: {
      id: number;
      title: string;
      description?: string;
      releaseDate: string;
      image?: any;
    } | null;
    getImageUrl: (image: any) => string;
  }
  
  export default function FeaturedNews({ latestNews, getImageUrl }: FeaturedNewsProps) {
    if (!latestNews) return null;
  
    return (
      <section className="section container">
        <h2 className="text-[28px] md:text-[32px] font-bold mb-6 text-investree-black">
          ข่าวเด่น
        </h2>
  
        <div className="grid md:grid-cols-2 gap-8 items-center bg-investree-grayBg rounded-2xl shadow-card p-6">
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
    );
  }
  