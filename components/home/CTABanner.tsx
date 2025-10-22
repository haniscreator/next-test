export default function CTABanner() {
    return (
      <section className="bg-[#0A2342] text-white py-[40px] md:py-[50px] text-center">
        <h2 className="text-[32px] md:text-[40px] font-bold leading-[120%] mb-6">
          จุดเริ่มต้น...สู่ความสำเร็จของคุณ
        </h2>
        <div className="flex justify-center gap-4">
          <button className="btn-green px-6 py-3 bg-[#3BB143] rounded-full font-medium">
            ระดมทุน
          </button>
          <button className="px-6 py-3 bg-white text-[#0A2342] rounded-full font-medium">
            ลงทุน
          </button>
        </div>
      </section>
    );
  }
  