import Image from "next/image";

export default function RightChoiceSection() {
  const items = [
    {
      img: "/images/icon-fast.svg",
      title: "ดำเนินการรวดเร็ว",
      desc: "เร่งกระบวนการระดมทุนให้สำเร็จอย่างรวดเร็ว เพื่อให้คุณไม่พลาดโอกาสทางธุรกิจที่สำคัญ",
    },
    {
      img: "/images/icon-secure.svg",
      title: "โครงสร้างปลอดภัยและโปร่งใส",
      desc: "ระบบการระดมทุนที่ตรวจสอบได้ พร้อมข้อมูลที่โปร่งใสในการตัดสินใจของนักลงทุน",
    },
    {
      img: "/images/icon-flexible.svg",
      title: "เงื่อนไขยืดหยุ่น",
      desc: "เงื่อนไขการระดมทุนที่ออกแบบมาให้เหมาะกับความต้องการ และศักยภาพของผู้ประกอบการแต่ละราย",
    },
    {
      img: "/images/icon-support.svg",
      title: "คู่คิดพร้อมให้คำปรึกษา",
      desc: "ทีมผู้เชี่ยวชาญคอยให้คำแนะนำในการเข้าถึงแหล่งทุน และช่วยวางแผนกลยุทธ์การเงินให้ธุรกิจของคุณเติบโตอย่างมั่นคง",
    },
  ];

  return (
    <section className="container bg-white border border-gray-200 shadow-lg rounded-[10px] p-10 mt-20">
      {/* Header */}
      <div className="text-center mb-10">
        <h2 className="text-[26px] md:text-[32px] font-bold leading-[130%] text-investree-navy">
          ทางเลือกที่ใช่{" "}
          <span className="text-investree-green">สำหรับธุรกิจของคุณ</span>
        </h2>
        <p className="text-gray-600 leading-[160%] text-[15px] md:text-[16px] mt-3 max-w-2xl mx-auto">
          สร้างโอกาสสู่ความเติบโต ด้วยคำแนะนำและความช่วยเหลือ เพื่อให้การเข้าถึงแหล่งเงินทุนของคุณเป็นไปได้ง่ายและมั่นใจมากขึ้น
          พร้อมทั้งช่วยให้คุณจัดการธุรกิจอย่างมีประสิทธิภาพ
        </p>
      </div>

      {/* Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
        {items.map((item, i) => (
          <div key={i} className="flex flex-col items-center">
            {/* ✅ Optimized Image */}
            <div className="relative w-12 h-12 mb-4">
              <Image
                src={item.img}
                alt={item.title}
                fill
                className="object-contain"
                sizes="48px"
                priority={false}
              />
            </div>

            <h3 className="text-investree-navy font-semibold mb-2">
              {item.title}
            </h3>
            <p className="text-gray-600 text-[15px] leading-[160%] max-w-[250px]">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
