"use client";

import { useState } from "react";

export default function FinancingCarousel() {
  const [currentSlide, setCurrentSlide] = useState(1);

  const slides = [
    {
      id: 1,
      title: "ระดมทุนเพื่อเพิ่มทุนหมุนเวียน",
      desc: "การระดมทุนผ่านแพลตฟอร์มเพื่อเพิ่มสภาพคล่องในการดำเนินธุรกิจในระยะสั้น...",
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
      desc: "เหมาะสำหรับธุรกิจที่ได้รับใบสั่งซื้อจากลูกค้าแล้วแต่ยังไม่ได้รับเงิน...",
      points: ["วงเงินสูงสุด 1,000,000 บาท", "ไม่ต้องใช้หลักทรัพย์ค้ำประกัน", "อัตราผลตอบแทนประมาณ 5–8%"],
      label: "P.O. Financing",
    },
    {
      id: 3,
      title: "ระดมทุนจากใบแจ้งหนี้หรือใบวางบิล",
      desc: "สำหรับธุรกิจที่ออกใบแจ้งหนี้ให้ลูกค้าแล้ว และรอการชำระเงิน...",
      points: ["วงเงินสูงสุด 1,000,000 บาท", "ระยะเวลาการระดมทุน 30–180 วัน", "อัตราผลตอบแทน 5–10% ต่อปี"],
      label: "Invoice Financing",
    },
  ];

  return (
    <section className="section container relative py-16">
      <div className="relative flex justify-center items-center overflow-hidden">
        <div className="flex gap-6 transition-transform duration-700 ease-in-out">
          {slides.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <div
                key={slide.id}
                className={`transition-all duration-700 flex-shrink-0 ${
                  isActive ? "scale-105 z-20 opacity-100" : "scale-90 z-10 opacity-70"
                }`}
                style={{ width: "300px" }}
              >
                <div
                  className={`rounded-2xl p-6 h-[480px] text-center border transition-all ${
                    isActive ? "bg-white shadow-xl" : "bg-gray-100 border-gray-200"
                  }`}
                >
                  <span
                    className={`inline-block text-xs px-3 py-1 rounded-full mb-3 ${
                      isActive ? "bg-investree-navy text-white" : "bg-gray-400 text-white"
                    }`}
                  >
                    {slide.label}
                  </span>
                  <h3 className={`text-[20px] font-semibold mb-3 ${isActive ? "text-investree-navy" : "text-gray-600"}`}>
                    {slide.title}
                  </h3>
                  <p className={`text-[15px] mb-4 ${isActive ? "text-gray-700" : "text-gray-500"}`}>{slide.desc}</p>
                  <ul className="text-left space-y-2 mt-4">
                    {slide.points.map((p, i) => (
                      <li key={i} className="flex gap-2">
                        <span className={isActive ? "text-investree-green" : "text-gray-400"}>•</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex justify-center mt-8 space-x-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`w-3 h-3 rounded-full ${i === currentSlide ? "bg-investree-green" : "bg-gray-300"}`}
          />
        ))}
      </div>
    </section>
  );
}
