"use client";

import { useState } from "react";
import Footer from "@/components/home/Footer";
import { ChevronDown } from "lucide-react";

export default function FAQPage() {
  const categories = ["หัวข้อทั้งหมด", "ระดมทุน", "ข้อเสนอ", "รับเงิน", "ค้นเงิน"];

  const [activeCategory, setActiveCategory] = useState("หัวข้อทั้งหมด");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      category: "เกี่ยวกับบริษัท",
      question: "หุ้นกู้คราวด์ฟันดิ้ง (Crowdfunding) คืออะไร?",
      answer:
        "หุ้นกู้คราวด์ฟันดิ้งคือการระดมทุนจากนักลงทุนรายย่อยหลายรายผ่านแพลตฟอร์มออนไลน์ เพื่อสนับสนุนธุรกิจ SME หรือโครงการที่ต้องการเงินทุน โดยมีกฎหมายรองรับจากสำนักงานคณะกรรมการกำกับหลักทรัพย์และตลาดหลักทรัพย์ (ก.ล.ต.)",
    },
    {
      category: "เกี่ยวกับบริษัท",
      question: "หุ้นกู้คราวด์ฟันดิ้ง มีกี่ประเภท แต่ละประเภทต่างกันอย่างไร?",
      answer:
        "หุ้นกู้คราวด์ฟันดิ้งมีทั้งแบบระยะสั้นและระยะยาว โดยแตกต่างกันที่ระยะเวลาคืนเงินต้นและผลตอบแทนที่ผู้ลงทุนจะได้รับ ซึ่งแต่ละโครงการจะระบุรายละเอียดไว้อย่างชัดเจนในหน้าเสนอขาย",
    },
    {
      category: "ระดมทุน",
      question: "การรักษาข้อมูลส่วนบุคคลของอินเวสทรี (ไทยแลนด์) ทำอย่างไร?",
      answer:
        "อินเวสทรีให้ความสำคัญกับความปลอดภัยของข้อมูลลูกค้า โดยใช้มาตรการรักษาความปลอดภัยตามมาตรฐานสากล รวมถึงการเข้ารหัสข้อมูลและการควบคุมสิทธิ์การเข้าถึงของพนักงานภายใน",
    },
    {
      category: "ระดมทุน",
      question: "กระบวนการยื่นขอระดมทุนกับอินเวสทรีมีขั้นตอนอย่างไร?",
      answer:
        "ผู้ประกอบการสามารถสมัครและยื่นแผนธุรกิจผ่านเว็บไซต์ หลังจากผ่านการประเมินเบื้องต้น ทีมงานจะติดต่อเพื่อดำเนินการตรวจสอบเอกสารและความน่าเชื่อถือ ก่อนนำเสนอแก่ผู้ลงทุนบนแพลตฟอร์ม",
    },
    {
      category: "ลงทุน",
      question: "นักลงทุนสามารถตรวจสอบสถานะการลงทุนได้จากที่ไหน?",
      answer:
        "สามารถตรวจสอบได้จากหน้าแดชบอร์ดของผู้ใช้งานภายในแพลตฟอร์ม ซึ่งจะแสดงรายละเอียดของการลงทุน ผลตอบแทน และสถานะการชำระเงินทั้งหมดแบบเรียลไทม์",
    },
  ];

  return (
    <main className="bg-white">
      {/* =======================
          Hero Section
      ======================= */}
      <section
        className="relative text-center py-[120px] md:py-[150px] bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: "url('/images/faq-hero-bg.png')" }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 container text-white">
          <h1 className="text-[32px] md:text-[44px] font-bold leading-[125%]">
            คำถามที่พบบ่อย
          </h1>
          <p className="mt-3 text-[18px] md:text-[20px] font-light text-white/90 max-w-2xl mx-auto">
            ที่เป็นประโยชน์สำหรับ SME และนักลงทุน <br />
            เพิ่มความมั่นใจในการลงทุน
          </p>

          <div className="flex justify-center gap-4 mt-6 flex-wrap">
            <button className="btn-green">เกี่ยวกับบริษัท</button>
            <button className="btn-outline">การลงทุน</button>
            <button className="btn-outline">การระดมทุน</button>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="absolute bottom-0 left-0 right-0 bg-investree-navy text-white text-sm md:text-base py-3">
          เพื่อส่งเสริมการเข้าถึงทางการเงินของทุกคน
          <span className="text-investree-green ml-1">ขอข้อมูลเพิ่ม</span>
        </div>
      </section>

      {/* =======================
          FAQ Section
      ======================= */}
      <section className="section container py-[60px]">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Left Filter */}
          <div>
            <h2 className="text-[22px] font-bold text-investree-navy mb-4">
              เกี่ยวกับบริษัท
            </h2>
            <p className="text-gray-600 mb-6">
              เลือกหัวข้อคำถามเกี่ยวกับบริษัท
            </p>
            <div className="flex flex-wrap gap-3">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-[14px] border transition ${
                    activeCategory === cat
                      ? "bg-investree-green text-white border-investree-green"
                      : "bg-white text-investree-black border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Right FAQ List */}
          <div className="md:col-span-3">
            {faqs.map((item, index) => (
              <div
                key={index}
                className="border-b border-gray-200 py-4 cursor-pointer"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-[16px] md:text-[17px] font-medium text-investree-navy">
                    {item.question}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      openIndex === index ? "rotate-180 text-investree-green" : "text-gray-500"
                    }`}
                  />
                </div>

                {openIndex === index && (
                  <p className="mt-3 text-gray-600 text-[15px] leading-relaxed">
                    {item.answer}
                  </p>
                )}
              </div>
            ))}

            <div className="text-center mt-10">
              <button className="px-6 py-3 border border-gray-300 rounded-full text-gray-600 hover:bg-gray-100 transition">
                View More (9/15)
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =======================
          Footer
      ======================= */}
      <Footer />
    </main>
  );
}
