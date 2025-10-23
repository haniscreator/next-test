import Image from "next/image";

export default function SuccessStoriesCarousel() {
  const stories = [
    {
      id: 1,
      cover: "/images/c1.png",
      profile: "/images/c1-person.png",
      title: "การระดมทุนคราวด์ฟันดิ้งช่วยเปลี่ยนชีวิตให้ธุรกิจ SME",
      name: "คุณสุนิสา แซ่ตั้ง",
      role: "ผู้ก่อตั้งบริษัท ฮาร์ทลี่ จำกัด",
    },
    {
      id: 2,
      cover: "/images/c2.png",
      profile: "/images/c2-person.png",
      title: "การระดมทุนคราวด์ฟันดิ้งช่วยผลักดันและสร้างโอกาสใหม่ในธุรกิจ",
      name: "คุณปกรณ์ จันทร์ศรี",
      role: "เจ้าของกิจการ ร้านอาหารไทย",
    },
    {
      id: 3,
      cover: "/images/c3.png",
      profile: "/images/c3-person.png",
      title: "การระดมทุนคราวด์ฟันดิ้งช่วยขยายกิจการได้อย่างมั่นคง",
      name: "คุณอัญญา รัตนศิริพงศ์",
      role: "CEO & Co-Founder บริษัท ฟูดเทค จำกัด",
    },
  ];

  return (
    <section className="py-[120px] bg-white text-center relative overflow-visible">
      {/* Header */}
      <h2 className="text-[26px] md:text-[32px] font-bold mb-12 text-investree-navy">
        เรื่องราวความสำเร็จ...{" "}
        <span className="text-investree-green">จากผู้ประกอบการเช่นคุณ</span>
      </h2>

      {/* Carousel */}
      <div className="relative flex justify-center items-center">
        {/* Left Arrow */}
        <button className="absolute left-2 md:left-10 bg-white shadow w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-50 transition">
          ‹
        </button>

        {/* Cards */}
        <div className="flex gap-6">
          {stories.map((item, i) => {
            const active = i === 1; // Default middle active
            return (
              <div
                key={i}
                className={`transition-all duration-700 ${
                  active
                    ? "scale-105 opacity-100 z-20"
                    : "scale-90 opacity-70 mt-8 z-10"
                }`}
                style={{ width: active ? "360px" : "300px" }}
              >
                {/* Cover Image */}
                <div className="relative rounded-2xl overflow-hidden shadow-md w-full h-[220px]">
                  <Image
                    src={item.cover}
                    alt={item.title}
                    fill
                    className="object-cover rounded-2xl"
                    sizes="(max-width: 768px) 100vw, 360px"
                    priority={active}
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                    <h3 className="text-white text-left text-[16px] md:text-[18px] font-semibold leading-[140%]">
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Profile */}
                <div className="flex items-center justify-center gap-3 mt-5">
                  <div className="relative w-[48px] h-[48px] rounded-full overflow-hidden">
                    <Image
                      src={item.profile}
                      alt={item.name}
                      fill
                      className="object-cover rounded-full"
                      sizes="48px"
                    />
                  </div>
                  <div className="text-left">
                    <p className="text-[15px] font-semibold text-investree-navy">
                      {item.name}
                    </p>
                    <p className="text-[14px] text-gray-500">{item.role}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Arrow */}
        <button className="absolute right-2 md:right-10 bg-white shadow w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-50 transition">
          ›
        </button>
      </div>
    </section>
  );
}
