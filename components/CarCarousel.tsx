"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

type Car = {
  id: number;
  name: string;
  brand?: { Name?: string };
  image?: { url?: string; formats?: { large?: { url?: string } } };
};

export default function CarCarousel({ cars }: { cars: Car[] }) {
  if (!cars || cars.length === 0) return null;

  return (
    <section className="mb-10">
      <h2 className="text-2xl font-semibold mb-4 text-center text-indigo-600">
        Top 3 Latest Cars
      </h2>

      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        spaceBetween={20}
        slidesPerView={1}
        loop
        className="rounded-xl overflow-hidden shadow-lg"
      >
        {cars.map((car) => {
          const img =
            car.image?.url || car.image?.formats?.large?.url || "/placeholder.jpg";
          return (
            <SwiperSlide key={car.id}>
              <div className="relative w-full h-[400px] md:h-[500px]">
                <img
                  src={img}
                  alt={car.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-6 text-white">
                  <h3 className="text-2xl font-semibold">{car.name}</h3>
                  {car.brand?.Name && (
                    <p className="text-sm text-gray-200">
                      {car.brand.Name}
                    </p>
                  )}
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
}
