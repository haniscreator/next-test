export default function QualificationSection() {
    return (
      <section className="container bg-white border border-gray-200 shadow-md rounded-[5px] p-10 mt-20">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-[22px] md:text-[28px] font-bold text-investree-navy mb-2">คุณสมบัติ</h2>
            <h3 className="text-[20px] md:text-[26px] font-bold text-investree-green">
              ของผู้ขอระดมทุน <br />
              <span className="text-investree-navy">Crowdfunding</span>
            </h3>
          </div>
  
          <div className="text-[15px] md:text-[16px] text-gray-700 space-y-4 leading-[160%]">
            <p><span className="text-investree-green font-semibold">ระยะเวลาดำเนินธุรกิจ</span> อย่างน้อย 1 ปีขึ้นไป</p>
            <p><span className="text-investree-green font-semibold">สถานะกิจการที่ชัดเจน</span> เช่น จดทะเบียนนิติบุคคล</p>
            <p><span className="text-investree-green font-semibold">ผู้ถือหุ้น</span> ต้องเป็นบุคคลสัญชาติไทยเกิน 50%</p>
            <p><span className="text-investree-green font-semibold">มีแผนการใช้เงินที่ชัดเจน</span> และสามารถชำระคืนได้</p>
          </div>
        </div>
      </section>
    );
  }
  