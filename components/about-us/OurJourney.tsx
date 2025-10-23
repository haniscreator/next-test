export const dynamic = 'force-dynamic';
export default function OurJourney() {
    const milestones = [
      {
        year: "2021",
        title: "License from SEC",
        desc: "Received official Securities and Exchange Commission licensing, marking our entry into the regulated financial services industry.",
      },
      {
        year: "2021",
        title: "Platform Launch",
        desc: "Successfully launched our digital platform, opening doors for SMEs to access innovative financing solutions.",
      },
      {
        year: "2024",
        title: "Helped 100 SMEs",
        desc: "Reached the milestone of supporting 100 small and medium enterprises with our financial services.",
      },
      {
        year: "2024",
        title: "4 Billion Baht Milestone",
        desc: "Achieved 4 billion Baht in total transaction volume, demonstrating our substantial impact on the SME ecosystem.",
      },
      {
        year: "2025",
        title: "Bond Rep License from SEC",
        desc: "Obtained Bond Representative License from SEC, expanding our regulatory capabilities and service offerings.",
      },
    ];
  
    return (
      <section className="section container py-20">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <div>
            <h2 className="text-investree-navy text-[26px] font-bold mb-3">
              การเดินทาง <span className="text-investree-green">Our Journey</span>
            </h2>
            <p className="text-gray-600 leading-relaxed max-w-md">
              การเดินไปอย่างต่อเนื่องของเราขับเคลื่อนไปด้วยเทคโนโลยีและความเข้าใจในความต้องการของตลาด
              เรามุ่งมั่นในการพัฒนานวัตกรรมและกลุ่มผู้ลงทุนที่จะสร้างสรรค์ระบบนิเวศทางการเงินที่ยั่งยืนต่อไป
            </p>
          </div>
  
          <div className="relative border-l-2 border-gray-200 pl-8">
            {milestones.map((item, index) => (
              <div key={index} className="relative mb-8">
                <span
                  className={`absolute -left-[11px] top-1.5 w-4 h-4 rounded-full border-2 border-white shadow ${
                    index === 0 ? "bg-investree-green" : "bg-gray-300 opacity-80"
                  }`}
                />
                <div
                  className={`pl-6 ${
                    index === 0 ? "text-investree-navy" : "text-gray-400"
                  }`}
                >
                  <h3
                    className={`font-semibold text-lg ${
                      index === 0 ? "text-investree-navy" : "text-gray-400"
                    }`}
                  >
                    {item.year}{" "}
                    <span
                      className={`block text-base font-normal ${
                        index === 0 ? "text-gray-700" : "text-gray-400"
                      }`}
                    >
                      {item.title}
                    </span>
                  </h3>
                  <p
                    className={`text-sm mt-1 leading-relaxed ${
                      index === 0 ? "text-gray-600" : "text-gray-400"
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  