export const metadata = {
    title: "ข่าวสารและบทความ | Investree",
    description: "ข่าวสารและบทความที่เป็นประโยชน์สำหรับ SME และนักลงทุน",
  };
  
  export default function NewsListPage() {
    const latestNews = {
      title: "ปลดล็อกศักยภาพ SME ไทย กับ 5 แหล่งเงินทุนทางเลือก (ไม่ต้องพึ่งธนาคาร)",
      date: "30 มิถุนายน 2025",
      image: "/images/news-1.png",
    };
  
    const allNews = [
      {
        id: 1,
        date: "30 มิถุนายน 2025",
        title: "Artificial Intelligence: Guide To Unlocking SME Potential",
        image: "/images/news-1.png",
      },
      {
        id: 2,
        date: "30 มิถุนายน 2025",
        title: "อินเวสทรี รุก SME ไทย ใช้แพลตฟอร์มออกหุ้นกู้ธุรกิจขนาดย่อม โตแตะ 1 พันล้านบาทภายในปีหน้า",
        image: "/images/news-2.png",
      },
      {
        id: 3,
        date: "30 มิถุนายน 2025",
        title: "4 ข้อแตกต่างระหว่างหุ้นกู้กับหุ้นสามัญ เรื่องต้องรู้ก่อนเริ่มลงทุน",
        image: "/images/news-3.png",
      },
      {
        id: 4,
        date: "30 มิถุนายน 2025",
        title: "5 ข้อน่ารู้ในการเพิ่มศักยภาพทางการเงินให้ธุรกิจคุณ",
        image: "/images/news-1.png",
      },
      {
        id: 5,
        date: "30 มิถุนายน 2025",
        title: "อินเวสทรี ร่วมกับ APEC ส่งเสริม SME ไทย",
        image: "/images/news-2.png",
      },
      {
        id: 6,
        date: "30 มิถุนายน 2025",
        title: "Crowdfunding ทำอย่างไรให้สำเร็จสำหรับนักลงทุนมือใหม่",
        image: "/images/news-3.png",
      },
    ];
  
    return (
      <main className="bg-white">
        {/* Hero Banner */}
        <section
          className="relative text-center py-[120px] md:py-[150px] bg-center bg-cover bg-no-repeat"
          style={{ backgroundImage: "url('/images/news-hero-bg.png')" }}
        >
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative z-10 container text-white">
            <h1 className="text-[36px] md:text-[48px] font-bold leading-[125%]">
              ข่าวสารและบทความ <br />
              ที่เป็นประโยชน์สำหรับ SME และนักลงทุน
            </h1>
  
            {/* Tabs */}
            <div className="flex justify-center gap-4 mt-8">
              <button className="btn-green">ข่าวสาร</button>
              <button className="btn-outline text-white border-white hover:bg-white hover:text-investree-navy">
                บทความ
              </button>
            </div>
          </div>
  
          {/* Bottom Banner */}
          <div className="absolute bottom-0 left-0 right-0 bg-investree-navy text-white text-sm md:text-base py-3">
            เพื่อส่งเสริมการเข้าถึงทางการเงินของทุกคน
            <span className="text-investree-green ml-1">ขอข้อมูลเพิ่ม</span>
          </div>
        </section>
  
        {/* Latest News */}
        <section className="section container">
          <h2 className="text-[28px] md:text-[32px] font-bold mb-6 text-investree-black">
            ข่าวล่าสุด
          </h2>
  
          <div className="grid md:grid-cols-2 gap-8 items-center bg-investree-grayBg rounded-2xl shadow-card p-6">
            <img
              src={latestNews.image}
              alt={latestNews.title}
              className="rounded-xl w-full h-[220px] md:h-[260px] object-cover"
            />
            <div>
              <h3 className="text-[20px] md:text-[22px] font-semibold text-investree-black leading-[140%]">
                {latestNews.title}
              </h3>
              <p className="text-[16px] text-gray-600 mt-2">{latestNews.date}</p>
            </div>
          </div>
        </section>
  
        {/* All News */}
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
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[180px] object-cover"
                />
                <div className="p-4">
                  <p className="text-sm text-gray-600 mb-2">{item.date}</p>
                  <h3 className="text-[16px] font-normal leading-[150%] text-investree-black line-clamp-3">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
  
          {/* View More Button */}
          <div className="text-center mt-10">
            <button className="btn-outline text-investree-navy border border-investree-navy hover:bg-gray-100">
              View More (9/15)
            </button>
          </div>
        </section>
      </main>
    );
  }
  