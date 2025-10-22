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
    Crowdfunding Qualification Section
======================= */}
<section className="container bg-white border border-gray-200 shadow-md rounded-[5px] p-10 mt-20">
  <div className="grid md:grid-cols-2 gap-10 items-start">
    {/* Left Column */}
    <div>
      <h2 className="text-[22px] md:text-[28px] font-bold leading-[130%] text-investree-navy mb-2">
        คุณสมบัติ
      </h2>
      <h3 className="text-[20px] md:text-[26px] font-bold leading-[130%] text-investree-green">
        ของผู้ขอระดมทุน <br />
        <span className="text-investree-navy">Crowdfunding</span>
      </h3>
    </div>

    {/* Right Column */}
    <div className="text-[15px] md:text-[16px] text-gray-700 space-y-4 leading-[160%]">
      <p>
        <span className="text-investree-green font-semibold">ระยะเวลาดำเนินธุรกิจ</span> 
        อย่างน้อย 1 ปีขึ้นไป เพื่อแสดงความมีเสถียรภาพของกิจการ
      </p>
      <p>
        <span className="text-investree-green font-semibold">สถานะกิจการที่ชัดเจน</span> 
        เช่น จดทะเบียนนิติบุคคล มีบัญชีรายรับรายจ่ายที่ถูกต้องตามกฎหมาย
      </p>
      <p>
        <span className="text-investree-green font-semibold">ผู้ถือหุ้น</span> 
        ต้องเป็นบุคคลสัญชาติไทยหรือถือหุ้นโดยคนไทยเกิน 50% 
        (สำหรับบริษัทจำกัด หรือห้างหุ้นส่วนจำกัด)
      </p>
      <p>
        <span className="text-investree-green font-semibold">มีแผนการใช้เงินที่ชัดเจน</span> 
        และมีความสามารถในการชำระคืนอย่างเหมาะสม
      </p>
    </div>
  </div>
</section>

    {/* =======================
    Success Stories Carousel Section (with spacing + arrows)
======================= */}
<section className="py-[120px] bg-white text-center relative overflow-visible">
  {/* Header */}
  <div className="mb-12">
    <h2 className="text-[26px] md:text-[32px] font-bold leading-[130%] text-investree-navy">
      เรื่องราวความสำเร็จ...
      <span className="text-investree-green">จากผู้ประกอบการเช่นคุณ</span>
    </h2>
    <p className="text-gray-600 text-[15px] md:text-[16px] mt-3 max-w-2xl mx-auto leading-[160%]">
      ฟังเรื่องราวจากผู้ประกอบการ SME ที่ได้รับประสบการณ์และแรงบันดาลใจ 
      จากการระดมทุนผ่านแพลตฟอร์มของ{" "}
      <span className="text-investree-green">Investree</span>
    </p>
  </div>

  {/* Carousel */}
  <div className="relative flex justify-center items-center pt-6">
    {/* Left Arrow */}
    <button
      className="absolute left-2 md:left-10 bg-white shadow-md border border-gray-200 w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-50 transition z-30"
      aria-label="Previous"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5 text-investree-navy"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
      </svg>
    </button>

    {/* Cards */}
    <div className="flex gap-6 transition-transform duration-700 ease-in-out">
      {[
        {
          id: 1,
          cover: "/images/c1.png",
          profile: "/images/c1-person.png",
          title: "การระดมทุนคราวด์ฟันดิ้งช่วยเปลี่ยนชีวิตให้ธุรกิจ SME",
          name: "คุณสุนิสา แซ่ตั้ง",
          role: "ผู้ก่อตั้งบริษัท ฮาร์ทลี่ จำกัด",
        },
        {
          id: 2,
          cover: "/images/c2.png",
          profile: "/images/c2-person.png",
          title: "การระดมทุนคราวด์ฟันดิ้งช่วยผลักดันและสร้างโอกาสใหม่ในธุรกิจ",
          name: "คุณปกรณ์ จันทร์ศรี",
          role: "เจ้าของกิจการ ร้านอาหารไทย",
        },
        {
          id: 3,
          cover: "/images/c3.png",
          profile: "/images/c3-person.png",
          title: "การระดมทุนคราวด์ฟันดิ้งช่วยขยายกิจการได้อย่างมั่นคง",
          name: "คุณอัญญา รัตนศิริพงศ์",
          role: "CEO & Co-Founder บริษัท ฟูดเทค จำกัด",
        },
      ].map((item, index) => {
        const isActive = index === 1; // Default middle item active
        return (
          <div
            key={item.id}
            className={`transition-all duration-700 ease-in-out flex-shrink-0 rounded-2xl overflow-hidden ${
              isActive ? "scale-105 z-20 opacity-100" : "scale-90 z-10 opacity-70 mt-8"
            }`}
            style={{ width: isActive ? "360px" : "300px" }}
          >
            {/* Card */}
            <div className="relative rounded-2xl overflow-hidden shadow-md">
              <img
                src={item.cover}
                alt={item.title}
                className="w-full h-[220px] object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                <h3 className="text-white text-left text-[16px] md:text-[18px] font-semibold leading-[140%]">
                  {item.title}
                </h3>
              </div>
            </div>

            {/* Person Info */}
            <div className="flex items-center justify-center gap-3 mt-5">
              <img
                src={item.profile}
                alt={item.name}
                className="w-[48px] h-[48px] rounded-full object-cover"
              />
              <div className="text-left">
                <p className="text-[15px] font-semibold text-investree-navy">
                  {item.name}
                </p>
                <p className="text-[14px] text-gray-500">{item.role}</p>
              </div>
            </div>

            {/* Success Label */}
            <div className="flex justify-center mt-3">
              <span className="inline-block bg-investree-green text-white px-4 py-1 rounded-full text-sm">
                สำเร็จแล้ว
              </span>
            </div>
          </div>
        );
      })}
    </div>

    {/* Right Arrow */}
    <button
      className="absolute right-2 md:right-10 bg-white shadow-md border border-gray-200 w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-50 transition z-30"
      aria-label="Next"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5 text-investree-navy"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </button>
  </div>

  {/* Pagination Dots */}
  <div className="flex justify-center mt-10 space-x-2">
    {[1, 2, 3].map((i) => (
      <button
        key={i}
        className={`w-3 h-3 rounded-full transition ${
          i === 2 ? "bg-investree-green" : "bg-gray-300 hover:bg-gray-400"
        }`}
      />
    ))}
  </div>
</section>

        {/* =======================
    Final CTA Section
======================= */}
<section className="container mt-5 mb-24">
  <div className="bg-investree-navy text-center text-white py-16 rounded-2xl shadow-md">
    <h2 className="text-[22px] md:text-[28px] font-bold mb-4">
      ถึงเวลา...เปลี่ยนโอกาสให้เป็นความจริง
    </h2>
    <p className="text-white/80 text-[15px] md:text-[16px] mb-8 max-w-2xl mx-auto leading-[160%]">
      พร้อมสร้างโอกาสใหม่ทางการเงินที่ช่วยธุรกิจคุณให้ก้าวไปข้างหน้าอย่างมั่นคง
      ด้วยโซลูชันทางการระดมทุนของเรา
    </p>
    <button className="bg-white text-investree-navy px-8 py-3 rounded-full font-medium hover:bg-gray-100 transition">
      สมัครเพื่อระดมทุน
    </button>
  </div>
</section>


      {/* =======================
          Footer
      ======================= */}
      <Footer />
    </main>
  );
}
