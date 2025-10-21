import { fetchAPI } from "@/lib/api";
import CarCard from "@/components/CarCard";
import CarCarousel from "@/components/CarCarousel";

export default async function HomePage() {
  const cars = await fetchAPI("/cars");
  const featuredCars = cars.filter((c: any) => c.isFeature);
  const recentCars = [...cars].sort(
    (a: any, b: any) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const latestCars = recentCars.slice(0, 3);

  return (
    <main className="max-w-6xl mx-auto p-6 space-y-10">
      {/* Carousel */}
      <CarCarousel cars={latestCars} />

      {/* Recent Cars */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Recent Cars</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentCars.slice(0, 6).map((car: any) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </section>

      {/* Featured Cars */}
      {featuredCars.length > 0 && (
        <section>
          <h2 className="text-2xl font-semibold mb-4 text-indigo-600">
            Featured Cars
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCars.map((car: any) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
