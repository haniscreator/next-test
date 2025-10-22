export default function NewsSection() {
    const news = [
      { id: 1, title: "Artificial Intelligence: Guide To Unlocking SME Potential", date: "30 มิถุนายน 2023" },
      { id: 2, title: "อินเวสทรี รุก SME ไทย", date: "30 มิถุนายน 2025" },
      { id: 3, title: "4 ปัจจัยหลักสร้างธุรกิจมั่นคง", date: "30 มิถุนายน 2025" },
    ];
  
    return (
      <section className="py-[40px] md:py-[50px] bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-[32px] md:text-[40px] font-bold leading-[120%] mb-[20px]">
            ข่าวสาร
          </h2>
  
          <div className="flex overflow-x-auto gap-6 pb-4">
            {news.map((item) => (
              <div
                key={item.id}
                className="min-w-[280px] md:min-w-[350px] bg-[#F9FAFB] rounded-2xl shadow-sm p-4"
              >
                <p className="text-[#0A2342] text-sm">{item.date}</p>
                <h3 className="text-[18px] font-normal mt-2">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  