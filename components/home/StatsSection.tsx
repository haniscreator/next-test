export const dynamic = 'force-dynamic';
export default function StatsSection() {
  const stats = [
    { value: "3.0", label: "ระดมทุนสำเร็จ (ล้านบาท)" },
    { value: "3.0", label: "ชำระคืนสำเร็จ (ล้านบาท)" },
    { value: "1", label: "จำนวนวัน ระดมทุนเฉลี่ย" },
    { value: "10.1%", label: "ผลตอบแทน เฉลี่ยต่อปี*" },
  ];

  return (
    <section className="section bg-investree-grayBg">
      <div className="container">
        <div className="rounded-2xl shadow-card bg-white p-8">
          {/* Heading */}
          <h2 className="text-[32px] md:text-[40px] font-bold leading-[120%] text-center mb-[20px] text-investree-navy">
            ความสำเร็จที่วัดผลได้
          </h2>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((item, i) => (
              <div key={i}>
                <p className="text-[36px] md:text-[40px] font-bold text-investree-navy">
                  {item.value}
                </p>
                <p className="text-[18px] font-light leading-[150%] text-investree-black">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {/* Disclaimer */}
          <p className="text-[14px] md:text-[16px] text-gray-500 text-center mt-6">
            *ผลตอบแทนเฉลี่ยของผู้ลงทุนในช่วงระยะเวลา 6 เดือนที่ผ่านมา
          </p>
        </div>
      </div>
    </section>
  );
}
