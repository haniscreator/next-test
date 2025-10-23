export const dynamic = 'force-dynamic';
export default function HeroSection() {
    return (
      <section
        className="relative text-center py-[120px] md:py-[150px] bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: "url('/images/about-hero.png')" }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 container text-white">
          <h1 className="text-[36px] md:text-[48px] font-bold leading-[125%]">
            เราไม่ได้เป็นแค่ Platform <br />
            เราเป็นโอกาสทางการเงินที่ทุกคนเข้าถึงได้
          </h1>
          <div className="flex justify-center gap-4 mt-8">
            <button className="btn-green">การเดินทางของเรา</button>
            <button className="btn-outline">ทีมบริหาร</button>
          </div>
        </div>
  
        <div className="absolute bottom-0 left-0 right-0 bg-investree-navy text-white text-sm md:text-base py-3">
          เพื่อส่งเสริมการเข้าถึงทางการเงินของทุกคน
          <span className="text-investree-green ml-1">#EveryoneCanGrow</span>
        </div>
      </section>
    );
  }
  