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

interface NewsItem {
  id: number;
  title: string;
  description?: string;
  releaseDate: string;
  image?: StrapiImage;
}

interface AllNewsListProps {
  allNews: NewsItem[];
  getImageUrl: (image: StrapiImage | undefined) => string;
}

export const dynamic = "force-dynamic";

export default function AllNewsList({ allNews, getImageUrl }: AllNewsListProps) {
  if (!allNews || allNews.length === 0) return null;

  return (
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
            {/* ✅ Optimized Image */}
            <div className="relative w-full h-[180px]">
              <Image
                src={getImageUrl(item.image)}
                alt={item.title}
                fill
                className="object-cover rounded-t-2xl"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority={false}
              />
            </div>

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
  );
}
