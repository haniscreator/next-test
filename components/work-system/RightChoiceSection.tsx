export default function RightChoiceSection() {
    const items = [
      { img: "/images/icon-fast.svg", title: "ดำเนินการรวดเร็ว", desc: "เร่งกระบวนการระดมทุนให้สำเร็จ..." },
      { img: "/images/icon-secure.svg", title: "โครงสร้างปลอดภัยและโปร่งใส", desc: "ระบบการระดมทุนที่ตรวจสอบได้..." },
      { img: "/images/icon-flexible.svg", title: "เงื่อนไขยืดหยุ่น", desc: "เงื่อนไขการระดมทุนที่ออกแบบมา..." },
      { img: "/images/icon-support.svg", title: "คู่คิดพร้อมให้คำปรึกษา", desc: "ทีมผู้เชี่ยวชาญคอยให้คำแนะนำ..." },
    ];
  
    return (
      <section className="container bg-white border border-gray-200 shadow-lg rounded-[10px] p-10 mt-20">
        <div className="text-center mb-10">
          <h2 className="text-[26px] md:text-[32px] font-bold leading-[130%] text-investree-navy">
            ทางเลือกที่ใช่ <span className="text-investree-green">สำหรับธุรกิจของคุณ</span>
          </h2>
          <p className="text-gray-600 leading-[160%] text-[15px] md:text-[16px] mt-3 max-w-2xl mx-auto">
            สร้างโอกาสสู่ความเติบโต ด้วยคำแนะนำและความช่วยเหลือ...
          </p>
        </div>
  
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          {items.map((item, i) => (
            <div key={i} className="flex flex-col items-center">
              <img src={item.img} alt={item.title} className="w-12 h-12 mb-4" />
              <h3 className="text-investree-navy font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 text-[15px] leading-[160%] max-w-[250px]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }
  