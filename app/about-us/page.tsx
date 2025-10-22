import Footer from "@/components/home/Footer";

export default function AboutUsPage() {
  return (
    <main className="bg-white">
      {/* =======================
          Hero Section
      ======================= */}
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

        {/* Bottom Tagline */}
        <div className="absolute bottom-0 left-0 right-0 bg-investree-navy text-white text-sm md:text-base py-3">
          เพื่อส่งเสริมการเข้าถึงทางการเงินของทุกคน
          <span className="text-investree-green ml-1">#EveryoneCanGrow</span>
        </div>
      </section>

      {/* =======================
          Vision & Mission
      ======================= */}
      <section className="section container text-center md:text-left py-20">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Vision */}
          <div>
            <h2 className="text-investree-navy text-[22px] font-semibold mb-3">
              วิสัยทัศน์ <span className="text-investree-green">Vision</span>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              เรามุ่งมั่นเป็นส่วนหนึ่งในการช่วยเหลือธุรกิจ SME ที่ขาดโอกาสทางการเงินให้เข้าถึงแหล่งเงินทุนได้อย่างเท่าเทียม
              และสร้างสังคมการเงินที่ทุกคนสามารถเข้าถึงได้ (Financial Inclusion)
            </p>
          </div>

          {/* Mission */}
          <div>
            <h2 className="text-investree-navy text-[22px] font-semibold mb-3">
              พันธกิจ <span className="text-investree-green">Mission</span>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              พัฒนาแพลตฟอร์มการให้บริการด้านการเงินแบบดิจิทัล ผ่าน
              <span className="text-investree-green font-medium">
                {" "}
                Crowdfunding Platform{" "}
              </span>
              ที่มีประสิทธิภาพ โปร่งใส และยั่งยืน เพื่อเชื่อมโยงนักลงทุนกับธุรกิจ
              SME ให้เกิดโอกาสทางการลงทุนที่มั่นคงและเติบโตไปด้วยกัน
            </p>
          </div>
        </div>

        <div className="text-center mt-10">
          <p className="text-investree-green text-[20px] font-semibold">
            #EveryoneCanGrow
          </p>
        </div>
      </section>

      {/* =======================
    Our Journey Timeline
======================= */}
<section className="section container py-20">
  <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
    {/* Left Content */}
    <div>
      <h2 className="text-investree-navy text-[26px] font-bold mb-3">
        การเดินทาง <span className="text-investree-green">Our Journey</span>
      </h2>
      <p className="text-gray-600 leading-relaxed max-w-md">
        การเดินไปอย่างต่อเนื่องของเราขับเคลื่อนไปด้วยเทคโนโลยีและความเข้าใจในความต้องการของตลาด
        เรามุ่งมั่นในการพัฒนานวัตกรรมและกลุ่มผู้ลงทุนที่จะสร้างสรรค์ระบบนิเวศทางการเงินที่ยั่งยืนต่อไป
      </p>
    </div>

    {/* Right Timeline */}
    <div className="relative border-l-2 border-gray-200 pl-8">
      {[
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
      ].map((item, index) => (
        <div key={index} className="relative mb-8">
          {/* Dot */}
          <span
            className={`absolute -left-[11px] top-1.5 w-4 h-4 rounded-full border-2 border-white shadow ${
              index === 0
                ? "bg-investree-green"
                : "bg-gray-300 opacity-80"
            }`}
          />
          {/* Text */}
          <div
            className={`pl-6 transition ${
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


      {/* =======================
          Management Team
      ======================= */}
      <section className="section container py-20">
        <h2 className="text-center text-[26px] md:text-[32px] font-bold text-investree-navy mb-2">
          ทีมบริหาร <span className="text-investree-green">Management</span>
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          ทีมบริหารของเราประกอบด้วยผู้เชี่ยวชาญจากหลากหลายสาขาที่มีความมุ่งมั่นในการสร้างสรรค์นวัตกรรมทางการเงินเพื่อการเติบโตอย่างยั่งยืน
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 justify-center text-center">
          {[
            {
              img: "/images/person-1.png",
              name: "ณัฏฐา พฤกษะณุช",
              title: "Chief Executive Officer & Co-Founder",
            },
            {
              img: "/images/person-2.png",
              name: "วรกร ศิริวัฒนา",
              title: "Chief Operating Officer & Co-Founder",
            },
            {
              img: "/images/person-3.png",
              name: "สุนิษา คุ้มพละธรรม",
              title: "Head of Business Development",
            },
            {
              img: "/images/person-4.png",
              name: "เก่งกาจ ราชวิลาสปัญญ์",
              title: "Chief Technology Officer",
            },
          ].map((p, i) => (
            <div key={i} className="text-center">
  <div className="relative mx-auto w-[200px] h-[200px] mb-4 rounded-2xl overflow-hidden bg-gray-50 shadow-sm">
    <img
      src={p.img}
      alt={p.name}
      className="absolute inset-0 w-full h-full object-contain object-top scale-110"
    />
  </div>
  <h3 className="font-semibold text-investree-navy">{p.name}</h3>
  <p className="text-gray-500 text-sm mt-1">{p.title}</p>
</div>

          ))}
        </div>
      </section>

      {/* =======================
          CTA Section
      ======================= */}
      <section className="bg-gradient-to-r from-investree-navy to-investree-blue text-white text-center py-16 rounded-none md:rounded-2xl container mb-20 shadow-lg">
        <h2 className="text-[24px] md:text-[28px] font-semibold mb-4">
          ก้าวต่อไปกับเรา
        </h2>
        <p className="text-white/90 mb-8 max-w-xl mx-auto">
          การเดินทางที่พาเราก้าวไปข้างหน้าเพื่อสร้างโอกาสทางการเงินที่เท่าเทียม
          ร่วมเป็นส่วนหนึ่งกับเราในการขับเคลื่อนการเติบโตอย่างยั่งยืน
        </p>
        <div className="flex justify-center gap-4">
          <button className="btn-outline bg-white text-investree-navy hover:bg-gray-100">
            สมัครร่วมงาน
          </button>
          <button className="btn-green">ร่วมเป็นพันธมิตร</button>
        </div>
      </section>

      {/* =======================
          Footer
      ======================= */}
      <Footer />
    </main>
  );
}
