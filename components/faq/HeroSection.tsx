export const dynamic = 'force-dynamic';
export default function HeroSection() {
    return (
      <section
        className="relative text-center py-[120px] md:py-[150px] bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: "url('/images/faq-hero-bg.png')" }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 container text-white">
          <h1 className="text-[32px] md:text-[44px] font-bold leading-[125%]">
            คำถามที่พบบ่อย
          </h1>
          <p className="mt-3 text-[18px] md:text-[20px] font-light text-white/90 max-w-2xl mx-auto">
            ที่เป็นประโยชน์สำหรับ SME และนักลงทุน <br />
            เพิ่มความมั่นใจในการลงทุน
          </p>
  
          <div className="flex justify-center gap-4 mt-6 flex-wrap">
            <button className="btn-green">เกี่ยวกับบริษัท</button>
            <button className="btn-outline">การลงทุน</button>
            <button className="btn-outline">การระดมทุน</button>
          </div>
        </div>
  
        <div className="absolute bottom-0 left-0 right-0 bg-investree-navy text-white text-sm md:text-base py-3">
          เพื่อส่งเสริมการเข้าถึงทางการเงินของทุกคน
          <span className="text-investree-green ml-1">ขอข้อมูลเพิ่ม</span>
        </div>
      </section>
    );
  }
  