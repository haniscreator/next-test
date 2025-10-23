export const dynamic = 'force-dynamic';
export default function CTABanner() {
  return (
    <section className="section bg-investree-navy text-white text-center px-4 md:px-6 mb-[60px] md:mb-[80px] rounded-2xl max-w-7xl mx-auto">
      <h2 className="text-[32px] md:text-[40px] font-bold leading-[120%] mb-6">
        จุดเริ่มต้น...สู่ความสำเร็จของคุณ
      </h2>

      <div className="flex justify-center flex-wrap gap-4">
        <button className="btn-green">ระดมทุน</button>
        <button className="btn-outline">ลงทุน</button>
      </div>
    </section>
  );
}
