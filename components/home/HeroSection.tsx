export default function HeroSection() {
    return (
      <section className="relative text-center py-[100px] md:py-[135px] bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-[36px] md:text-[50px] font-bold leading-[125%]">
            โอกาสในการเติบโต <br className="hidden md:block" />
            ควรเป็นของทุกคน
          </h1>
  
          <div className="flex justify-center gap-4 mt-8">
            <button className="px-6 py-3 bg-[#3BB143] text-white rounded-full font-medium">
              สำหรับผู้ประกอบการ
            </button>
            <button className="px-6 py-3 bg-[#0A2342] text-white rounded-full font-medium">
              สำหรับนักลงทุน
            </button>
          </div>
  
          <img
            src="/images/hero-building.jpg"
            alt="Buildings"
            className="mt-10 rounded-2xl shadow-md w-full object-cover"
          />
        </div>
  
        <div className="mt-6 bg-[#0A2342] text-white py-3 text-sm md:text-base">
          เพื่อส่งเสริมการเข้าถึงทางการเงินของทุกคน
          <span className="text-[#3BB143] ml-1">ขอข้อมูลเพิ่ม</span>
        </div>
      </section>
    );
  }
  