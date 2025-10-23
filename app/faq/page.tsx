"use client";

import { useState } from "react";
import HeroSection from "@/components/faq/HeroSection";
import FAQFilter from "@/components/faq/FAQFilter";
import FAQList from "@/components/faq/FAQList";
import Footer from "@/components/home/Footer";
export const dynamic = 'force-dynamic';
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
      <HeroSection />

      <section className="section container py-[60px]">
        <div className="grid md:grid-cols-4 gap-10">
          <FAQFilter
            categories={categories}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />
          <FAQList
            faqs={faqs}
            activeCategory={activeCategory}
            openIndex={openIndex}
            setOpenIndex={setOpenIndex}
          />
        </div>
      </section>

      <Footer />
    </main>
  );
}
