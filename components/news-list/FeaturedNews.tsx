import Image from "next/image";

interface StrapiImageFormat {
  url: string;
}

interface StrapiImage {
  url: string;
  formats?: {
    small?: StrapiImageFormat;
    medium?: StrapiImageFormat;
    large?: StrapiImageFormat;
  };
}

interface FeaturedNewsItem {
  id: number;
  title: string;
  description?: string;
  releaseDate: string;
  image?: StrapiImage;
}

interface FeaturedNewsProps {
  latestNews: FeaturedNewsItem | null;
  getImageUrl: (image: StrapiImage | undefined) => string;
}

export const dynamic = "force-dynamic";

export default function FeaturedNews({ latestNews, getImageUrl }: FeaturedNewsProps) {
  if (!latestNews) return null;

  return (
    <section className="section container">
      <h2 className="text-[28px] md:text-[32px] font-bold mb-6 text-investree-black">
        ข่าวเด่น
      </h2>

      <div className="grid md:grid-cols-2 gap-8 items-center bg-investree-grayBg rounded-2xl shadow-card p-6">
        {/* ✅ Optimized Image */}
        <div className="relative w-full h-[220px] md:h-[260px]">
          <Image
            src={getImageUrl(latestNews.image)}
            alt={latestNews.title}
            fill
            className="rounded-xl object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>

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
