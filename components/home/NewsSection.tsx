import Image from "next/image";

export const dynamic = "force-dynamic";

export default function NewsSection() {
  const news = [
    {
      id: 1,
      title: "Artificial Intelligence: Guide To Unlocking SME Potential",
      date: "30 มิถุนายน 2023",
      image: "/images/news-1.png",
    },
    {
      id: 2,
      title: "อินเวสทรี รุก SME ไทย",
      date: "30 มิถุนายน 2025",
      image: "/images/news-2.png",
    },
    {
      id: 3,
      title: "4 ปัจจัยหลักสร้างธุรกิจมั่นคง",
      date: "30 มิถุนายน 2025",
      image: "/images/news-3.png",
    },
  ];

  return (
    <section className="section bg-white">
      <div className="container">
        {/* Heading */}
        <h2 className="text-[32px] md:text-[40px] font-bold leading-[120%] mb-[20px] text-investree-navy">
          ข่าวสาร
        </h2>

        {/* News List */}
        <div className="flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-visible gap-6 pb-4">
          {news.map((item) => (
            <div
              key={item.id}
              className="min-w-[280px] md:min-w-0 bg-investree-grayBg rounded-2xl shadow-card p-4 flex-shrink-0"
            >
              {/* ✅ Optimized Image */}
              <div className="relative w-full h-[180px] mb-4">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="rounded-xl object-cover"
                  sizes="(max-width: 768px) 80vw, 33vw"
                  priority={false}
                />
              </div>

              {/* Date */}
              <p className="text-investree-navy text-sm">{item.date}</p>

              {/* Title */}
              <h3 className="text-[18px] font-normal mt-2 leading-[150%] text-investree-black">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
