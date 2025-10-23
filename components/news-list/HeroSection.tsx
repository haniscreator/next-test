export const dynamic = 'force-dynamic';
export default function HeroSection() {
    return (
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
  
          <div className="flex justify-center gap-4 mt-8">
            <button className="btn-green">ข่าวสาร</button>
            <button className="btn-outline text-white border-white hover:bg-white hover:text-investree-navy">
              บทความ
            </button>
          </div>
        </div>
  
        <div className="absolute bottom-0 left-0 right-0 bg-investree-navy text-white text-sm md:text-base py-3">
          เพื่อส่งเสริมการเข้าถึงทางการเงินของทุกคน
          <span className="text-investree-green ml-1">ขอข้อมูลเพิ่ม</span>
        </div>
      </section>
    );
  }
  