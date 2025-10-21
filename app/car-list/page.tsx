"use client";

import { useEffect, useState } from "react";
import CarCard from "@/components/CarCard";
import { fetchAPI } from "@/lib/api";

export default function CarListPage() {
  const [cars, setCars] = useState<any[]>([]);
  const [filteredCars, setFilteredCars] = useState<any[]>([]);
  const [brands, setBrands] = useState<any[]>([]);
  const [years, setYears] = useState<any[]>([]);

  const [search, setSearch] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedYear, setSelectedYear] = useState("");

  // Fetch data from Strapi
  useEffect(() => {
    async function loadData() {
      try {
        const carData = await fetchAPI("/cars?populate=*");
        const brandData = await fetchAPI("/brands");
        const yearData = await fetchAPI("/released-years");

        setCars(carData);
        setFilteredCars(carData);
        setBrands(brandData);
        setYears(yearData);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    }
    loadData();
  }, []);

  // Filter logic
  useEffect(() => {
    let results = [...cars];

    if (search) {
      const term = search.toLowerCase();
      results = results.filter(
        (c) =>
          c.name.toLowerCase().includes(term) ||
          (c.description && c.description.toLowerCase().includes(term))
      );
    }

    if (selectedBrand) {
      results = results.filter((c) => c.brand?.Name === selectedBrand);
    }

    if (selectedYear) {
      results = results.filter(
        (c) => c.released_year?.releasedYear === selectedYear
      );
    }

    setFilteredCars(results);
  }, [search, selectedBrand, selectedYear, cars]);

  return (
    <main className="max-w-7xl mx-auto p-6 space-y-10">
      <header className="text-center">
        <h1 className="text-4xl font-bold text-indigo-600">🚗 Car List</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Browse, search, and filter cars from the collection
        </p>
      </header>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-card p-4 rounded-xl shadow-sm border border-border">
        <input
          type="text"
          placeholder="Search cars..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/3 p-2 border border-border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none bg-background text-foreground"
        />

        <select
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          className="w-full md:w-1/4 p-2 border border-border rounded-lg bg-background text-foreground"
        >
          <option value="">All Brands</option>
          {brands.map((b: any) => (
            <option key={b.id} value={b.Name}>
              {b.Name}
            </option>
          ))}
        </select>

        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          className="w-full md:w-1/4 p-2 border border-border rounded-lg bg-background text-foreground"
        >
          <option value="">All Years</option>
          {years.map((y: any) => (
            <option key={y.id} value={y.releasedYear}>
              {y.releasedYear}
            </option>
          ))}
        </select>
      </div>

      {/* Results */}
      {filteredCars.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">No cars found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </main>
  );
}
