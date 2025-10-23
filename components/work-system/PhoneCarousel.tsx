"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function PhoneCarousel() {
  const [current, setCurrent] = useState(0);

  const phones = [
    { id: 1, image: "/images/phone-1.png" },
    { id: 2, image: "/images/phone-2.png" },
    { id: 3, image: "/images/phone-3.png" },
  ];

  useEffect(() => {
    const interval = setInterval(
      () => setCurrent((p) => (p + 1) % phones.length),
      5000
    );
    return () => clearInterval(interval);
  }, [phones.length]);

  return (
    <section className="py-[100px] bg-white text-center overflow-visible relative">
      {/* Heading */}
      <h2 className="text-[26px] md:text-[32px] font-bold mb-10 text-investree-navy">
        เส้นทางสู่การระดมทุนของคุณ <br />
        <span className="text-investree-green">ง่ายๆ ใน 5 ขั้นตอน</span>
      </h2>

      {/* ✅ Carousel */}
      <div className="flex justify-center items-center gap-8">
        {phones.map((item, i) => {
          const active = i === current;
          return (
            <div
              key={item.id}
              className={`transition-all flex justify-center ${
                active
                  ? "scale-105 opacity-100"
                  : "scale-90 opacity-60 mt-6"
              }`}
              style={{ width: active ? "270px" : "220px" }}
            >
              {/* ✅ Optimized Image */}
              <div
                className="relative rounded-[28px]"
                style={{
                  width: active ? 270 : 220,
                  height: active ? 520 : 460,
                }}
              >
                <Image
                  src={item.image}
                  alt={`Phone ${i + 1}`}
                  fill
                  className="object-contain rounded-[28px]"
                  sizes="(max-width: 768px) 80vw, 270px"
                  priority={false}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Dots */}
      <div className="flex justify-center mt-8 space-x-2">
        {phones.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full ${
              i === current
                ? "bg-investree-green"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
