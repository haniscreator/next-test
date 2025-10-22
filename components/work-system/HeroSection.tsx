export default function HeroSection() {
    return (
      <section
        className="relative text-center py-[120px] md:py-[150px] bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: "url('/images/work-hero-bg.png')" }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 container text-white">
          <h1 className="text-[32px] md:text-[44px] font-bold leading-[125%]">
            เงินทุนที่มาช้า เท่ากับโอกาสที่หายไป
          </h1>
  
          <div className="flex justify-center gap-4 mt-6 flex-wrap">
            <button className="btn-green">ยื่นขอระดมทุน</button>
            <button className="btn-outline">เริ่มระดมทุน</button>
          </div>
        </div>
  
        <div className="absolute bottom-0 left-0 right-0 bg-investree-navy text-white text-sm md:text-base py-3">
          เพื่อส่งเสริมการเข้าถึงทางการเงินของทุกคน
          <span className="text-investree-green ml-1">ขอข้อมูลเพิ่ม</span>
        </div>
      </section>
    );
  }
  