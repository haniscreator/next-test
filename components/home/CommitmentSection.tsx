export const dynamic = 'force-dynamic';
export default function CommitmentSection() {
  return (
    <section className="section bg-investree-grayBg">
      <div className="container grid md:grid-cols-2 gap-8 items-center">
        <h2 className="text-[32px] md:text-[40px] font-bold leading-[120%]">
          คำมั่นสัญญา... <br />
          <span className="text-investree-navy">
            สู่ความโปร่งใส และน่าเชื่อถือ
          </span>
        </h2>

        <p className="text-[18px] font-light leading-[150%] text-investree-black">
          CrowdFunding Platform ของเรายึดมั่นในมาตรฐานความโปร่งใส ตรวจสอบได้
          และให้ความสำคัญกับความเชื่อมั่นของผู้ลงทุนและผู้ประกอบการ
        </p>
      </div>
    </section>
  );
}
