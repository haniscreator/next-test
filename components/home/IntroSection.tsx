export const dynamic = 'force-dynamic';
export default function IntroSection() {
  return (
    <section className="section bg-white">
      <div className="container text-center md:text-left">
        <h2 className="text-[32px] md:text-[40px] font-bold leading-[120%] mb-[10px]">
          เราคือสะพาน{" "}
          <span className="text-investree-navy">เชื่อมโอกาส</span>
        </h2>

        <p className="text-[20px] md:text-[18px] font-light leading-[150%] text-investree-black max-w-3xl mx-auto md:mx-0">
          Crowdfunding Platform ของเราเชื่อมต่อผู้ลงทุนกับ SME ไทยที่ต้องการเงินทุน
          เพื่อสร้างการเติบโตให้กับเศรษฐกิจท้องถิ่น
        </p>
      </div>
    </section>
  );
}
