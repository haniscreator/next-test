"use client";

import { useState, useEffect } from "react";
import Footer from "@/components/home/Footer";

export default function WorkSystemPage() {
  const [currentSlide, setCurrentSlide] = useState(1);
  const [currentPhone, setCurrentPhone] = useState(0);

  const slides = [
    {
      id: 1,
      title: "ระดมทุนเพื่อเพิ่มทุนหมุนเวียน",
      desc: "การระดมทุนผ่านแพลตฟอร์มเพื่อเพิ่มสภาพคล่องในการดำเนินธุรกิจในระยะสั้น เหมาะสำหรับผู้ประกอบการ SME ที่ต้องการเงินทุนหมุนเวียนระยะสั้นเพื่อซื้อวัตถุดิบหรือชำระค่าใช้จ่ายต่าง ๆ",
      points: [
        "จำนวนเงินระดมทุนสูงสุด 1,000,000 บาท",
        "ระยะเวลาการระดมทุน 30–180 วัน",
        "ผลตอบแทนเฉลี่ย 8–10% ต่อปี",
      ],
      label: "Working Capital Loan",
    },
    {
      id: 2,
      title: "ระดมทุนจากใบสั่งซื้อ",
      desc: "เหมาะสำหรับธุรกิจที่ได้รับใบสั่งซื้อจากลูกค้าแล้วแต่ยังไม่ได้รับเงิน สามารถนำใบสั่งซื้อมาระดมทุนเพื่อหมุนเวียนในธุรกิจได้ทันที",
      points: [
        "วงเงินสูงสุด 1,000,000 บาท",
        "ไม่ต้องใช้หลักทรัพย์ค้ำประกัน",
        "อัตราผลตอบแทนประมาณ 5–8%",
      ],
      label: "P.O. Financing",
    },
    {
      id: 3,
      title: "ระดมทุนจากใบแจ้งหนี้หรือใบวางบิล",
      desc: "สำหรับธุรกิจที่ออกใบแจ้งหนี้ให้ลูกค้าแล้ว และรอการชำระเงิน สามารถนำใบแจ้งหนี้นั้นมาระดมทุนเพื่อให้มีเงินสดหมุนเวียนทันเวลา",
      points: [
        "วงเงินสูงสุด 1,000,000 บาท",
        "ระยะเวลาการระดมทุน 30–180 วัน",
        "อัตราผลตอบแทน 5–10% ต่อปี",
      ],
      label: "Invoice Financing",
    },
  ];

  const phoneSlides = [
    { id: 1, image: "/images/phone-1.png" },
    { id: 2, image: "/images/phone-2.png" },
    { id: 3, image: "/images/phone-3.png" }
  ];

  // Auto rotate phone carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhone((prev) => (prev + 1) % phoneSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [phoneSlides.length]);

  return (
    <main className="bg-white">
      {/* =======================
          Hero Section
      ======================= */}
      <section
        className="relative text-center py-[120px] md:py-[150px] bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: "url('/images/work-hero-bg.png')" }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 container text-white">
          <h1 className="text-[32px] md:text-[44px] font-bold leading-[125%]">
            เงินทุนที่มาช้า เท่ากับโอกาสที่หายไป
          </h1>

          <div className="flex justify-center gap-4 mt-6 flex-wrap">
            <button className="btn-green">ยื่นขอระดมทุน</button>
            <button className="btn-outline">เริ่มระดมทุน</button>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="absolute bottom-0 left-0 right-0 bg-investree-navy text-white text-sm md:text-base py-3">
          เพื่อส่งเสริมการเข้าถึงทางการเงินของทุกคน
          <span className="text-investree-green ml-1">ขอข้อมูลเพิ่ม</span>
        </div>
      </section>

      {/* =======================
          Intro Section
      ======================= */}
      <section className="section container text-center py-16">
        <h2 className="text-[28px] md:text-[34px] font-bold text-investree-navy leading-[130%] mb-4">
          เงินทุนที่ดี...คือเงินทุนที่มาในเวลาที่ธุรกิจต้องการ
        </h2>
        <p className="text-gray-600 text-[16px] md:text-[18px] max-w-3xl mx-auto leading-[150%]">
          เราช่วยให้ผู้ประกอบการเข้าถึงแหล่งเงินทุนที่เหมาะสมผ่านระบบ
          <span className="text-investree-green font-medium"> Crowdfunding </span>
          เพื่อปลดล็อกศักยภาพและโอกาสทางธุรกิจของคุณ
        </p>
      </section>

      {/* =======================
          Financing Cards Carousel
      ======================= */}
      <section className="section container relative py-16">
        <div className="relative flex justify-center items-center overflow-hidden">
          <div className="flex gap-6 transition-transform duration-700 ease-in-out">
            {slides.map((slide, index) => {
              const isActive = index === currentSlide;
              return (
                <div
                  key={slide.id}
                  className={`relative transition-all duration-700 ease-in-out flex-shrink-0 
                    ${isActive ? "scale-105 z-20 opacity-100" : "scale-90 z-10 opacity-70"}`}
                  style={{ width: "300px", transformOrigin: "center center" }}
                >
                  <div
                    className={`rounded-2xl shadow-card p-6 h-[480px] text-center border transition-all duration-500 
                      ${isActive ? "bg-white border-gray-100 shadow-xl" : "bg-gray-100 border-gray-200"}`}
                  >
                    <span
                      className={`inline-block text-xs px-3 py-1 rounded-full mb-3 ${
                        isActive ? "bg-investree-navy text-white" : "bg-gray-400 text-white"
                      }`}
                    >
                      {slide.label}
                    </span>

                    <h3
                      className={`text-[20px] font-semibold leading-[140%] mb-3 ${
                        isActive ? "text-investree-navy" : "text-gray-600"
                      }`}
                    >
                      {slide.title}
                    </h3>

                    <p
                      className={`text-[15px] leading-[150%] mb-4 ${
                        isActive ? "text-gray-700" : "text-gray-500"
                      }`}
                    >
                      {slide.desc}
                    </p>

                    <ul className="text-left text-gray-600 space-y-2 mt-4">
                      {slide.points.map((p, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span
                            className={`mt-[2px] ${
                              isActive ? "text-investree-green" : "text-gray-500"
                            }`}
                          >
                            •
                          </span>
                          <span className={isActive ? "" : "text-gray-500"}>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-8 space-x-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-3 h-3 rounded-full transition ${
                i === currentSlide
                  ? "bg-investree-green"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </section>

      {/* =======================
          Right Choice Section
      ======================= */}
      <section className="container bg-white border border-gray-200 shadow-lg rounded-[10px] p-10 mt-20">
        <div className="text-center mb-10">
          <h2 className="text-[26px] md:text-[32px] font-bold leading-[130%] text-investree-navy">
            ทางเลือกที่ใช่{" "}
            <span className="text-investree-green">สำหรับธุรกิจของคุณ</span>
          </h2>
          <p className="text-gray-600 leading-[160%] text-[15px] md:text-[16px] mt-3 max-w-2xl mx-auto">
            สร้างโอกาสสู่ความเติบโต ด้วยคำแนะนำและความช่วยเหลือ เพื่อให้การเข้าถึงแหล่งเงินทุนของคุณเป็นไปได้ง่ายและมั่นใจมากขึ้น
            พร้อมทั้งช่วยให้คุณจัดการธุรกิจอย่างมีประสิทธิภาพ
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          {[
            {
              img: "/images/icon-fast.svg",
              title: "ดำเนินการรวดเร็ว",
              desc: "เร่งกระบวนการระดมทุนให้สำเร็จอย่างรวดเร็ว เพื่อให้คุณไม่พลาดโอกาสทางธุรกิจที่สำคัญ",
            },
            {
              img: "/images/icon-secure.svg",
              title: "โครงสร้างปลอดภัยและโปร่งใส",
              desc: "ระบบการระดมทุนที่ตรวจสอบได้ พร้อมข้อมูลที่โปร่งใสในการตัดสินใจของนักลงทุน",
            },
            {
              img: "/images/icon-flexible.svg",
              title: "เงื่อนไขยืดหยุ่น",
              desc: "เงื่อนไขการระดมทุนที่ออกแบบมาให้เหมาะกับความต้องการ และศักยภาพของผู้ประกอบการแต่ละราย",
            },
            {
              img: "/images/icon-support.svg",
              title: "คู่คิดพร้อมให้คำปรึกษา",
              desc: "ทีมผู้เชี่ยวชาญคอยให้คำแนะนำในการเข้าถึงแหล่งทุน และช่วยวางแผนกลยุทธ์การเงินให้ธุรกิจของคุณเติบโตอย่างมั่นคง",
            },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center">
              <img src={item.img} alt={item.title} className="w-12 h-12 mb-4" />
              <h3 className="text-investree-navy font-semibold mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-[15px] leading-[160%] max-w-[250px]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =======================
    5-Step Phone Carousel (Images Only, No Shadow, Fixed Cut-Off)
======================= */}
<section className="py-[100px] bg-white text-center overflow-visible relative">
  <div className="mb-10">
    <h2 className="text-[26px] md:text-[32px] font-bold leading-[130%] text-investree-navy">
      เส้นทางสู่การระดมทุนของคุณ <br />
      <span className="text-investree-green">ง่ายๆ ใน 5 ขั้นตอน</span>
    </h2>
  </div>

  <div className="relative flex justify-center items-center">
    <div className="flex gap-8 transition-transform duration-700 ease-in-out">
      {phoneSlides.map((item, index) => {
        const isActive = index === currentPhone;
        return (
          <div
            key={item.id}
            className={`transition-all duration-700 ease-in-out flex-shrink-0 flex justify-center ${
              isActive
                ? "scale-105 opacity-100 z-20"
                : "scale-90 opacity-60 z-10 mt-6"
            }`}
            style={{
              width: isActive ? "270px" : "220px",
              height: isActive ? "520px" : "460px",
            }}
          >
            <img
              src={item.image}
              alt={`Phone step ${item.id}`}
              className={`object-contain rounded-[28px] transition-all duration-700 ${
                isActive ? "h-[520px]" : "h-[460px]"
              }`}
            />
          </div>
        );
      })}
    </div>
  </div>

  {/* Pagination Dots */}
  <div className="flex justify-center mt-8 space-x-2">
    {phoneSlides.map((_, i) => (
      <button
        key={i}
        onClick={() => setCurrentPhone(i)}
        className={`w-3 h-3 rounded-full transition ${
          i === currentPhone
            ? "bg-investree-green"
            : "bg-gray-300 hover:bg-gray-400"
        }`}
      />
    ))}
  </div>
</section>


      {/* =======================
          Footer
      ======================= */}
      <Footer />
    </main>
  );
}
