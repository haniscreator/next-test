export default function SuccessStoriesCarousel() {
    const stories = [
      { id: 1, cover: "/images/c1.png", profile: "/images/c1-person.png", title: "การระดมทุนคราวด์ฟันดิ้งช่วยเปลี่ยนชีวิตให้ธุรกิจ SME", name: "คุณสุนิสา แซ่ตั้ง", role: "ผู้ก่อตั้งบริษัท ฮาร์ทลี่ จำกัด" },
      { id: 2, cover: "/images/c2.png", profile: "/images/c2-person.png", title: "การระดมทุนคราวด์ฟันดิ้งช่วยผลักดันและสร้างโอกาสใหม่ในธุรกิจ", name: "คุณปกรณ์ จันทร์ศรี", role: "เจ้าของกิจการ ร้านอาหารไทย" },
      { id: 3, cover: "/images/c3.png", profile: "/images/c3-person.png", title: "การระดมทุนคราวด์ฟันดิ้งช่วยขยายกิจการได้อย่างมั่นคง", name: "คุณอัญญา รัตนศิริพงศ์", role: "CEO & Co-Founder บริษัท ฟูดเทค จำกัด" },
    ];
  
    return (
      <section className="py-[120px] bg-white text-center relative">
        <h2 className="text-[26px] md:text-[32px] font-bold mb-12 text-investree-navy">
          เรื่องราวความสำเร็จ... <span className="text-investree-green">จากผู้ประกอบการเช่นคุณ</span>
        </h2>
        <div className="relative flex justify-center items-center">
          <button className="absolute left-2 md:left-10 bg-white shadow w-10 h-10 rounded-full">‹</button>
          <div className="flex gap-6">
            {stories.map((item, i) => {
              const active = i === 1;
              return (
                <div key={i} className={`transition-all ${active ? "scale-105" : "scale-90 mt-8 opacity-70"}`} style={{ width: active ? "360px" : "300px" }}>
                  <div className="relative rounded-2xl overflow-hidden shadow-md">
                    <img src={item.cover} alt={item.title} className="w-full h-[220px] object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                      <h3 className="text-white text-left text-[16px] md:text-[18px] font-semibold leading-[140%]">{item.title}</h3>
                    </div>
                  </div>
                  <div className="flex items-center justify-center gap-3 mt-5">
                    <img src={item.profile} alt={item.name} className="w-[48px] h-[48px] rounded-full object-cover" />
                    <div className="text-left">
                      <p className="text-[15px] font-semibold text-investree-navy">{item.name}</p>
                      <p className="text-[14px] text-gray-500">{item.role}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <button className="absolute right-2 md:right-10 bg-white shadow w-10 h-10 rounded-full">›</button>
        </div>
      </section>
    );
  }
  