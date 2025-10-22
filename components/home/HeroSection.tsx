export default function HeroSection() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative text-center py-[100px] md:py-[135px] bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-building.png')" }}
      >
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative container max-w-5xl z-10 text-white">
          {/* Heading */}
          <h1 className="text-[36px] md:text-[50px] font-bold leading-[125%]">
            โอกาสในการเติบโต <br className="hidden md:block" />
            ควรเป็นของทุกคน
          </h1>

          {/* CTA Buttons */}
          <div className="flex justify-center flex-wrap gap-4 mt-8">
            <button className="btn-green">สำหรับผู้ประกอบการ</button>
            <button className="btn-navy">สำหรับนักลงทุน</button>
          </div>
        </div>
      </section>

      {/* Separate Bottom Banner */}
      <div className="bg-investree-navy text-white py-3 text-sm md:text-base text-center">
        เพื่อส่งเสริมการเข้าถึงทางการเงินของทุกคน
        <span className="text-investree-green ml-1">ขอข้อมูลเพิ่ม</span>
      </div>
    </>
  );
}
