"use client";

import { useEffect, useState } from "react";
import CarCard from "@/components/CarCard";
import { fetchAPI } from "@/lib/api";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Search, X } from "lucide-react";
import Link from "next/link";


export default function CarListPage() {
  const [cars, setCars] = useState<any[]>([]);
  const [filteredCars, setFilteredCars] = useState<any[]>([]);
  const [brands, setBrands] = useState<any[]>([]);
  const [years, setYears] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedYear, setSelectedYear] = useState("");

  // Load data from Strapi
  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const carRes = await fetchAPI("/cars?populate=*");
        const brandRes = await fetchAPI("/brands");
        const yearRes = await fetchAPI("/released-years");

        setCars(carRes);
        setFilteredCars(carRes);
        setBrands(brandRes);
        setYears(yearRes);
      } catch (err) {
        console.error("Error loading data:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Filtering logic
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
      results = results.filter(
        (c) => c.brand?.Name?.toLowerCase() === selectedBrand.toLowerCase()
      );
    }
    if (selectedYear) {
      results = results.filter(
        (c) => c.released_year?.releasedYear === selectedYear
      );
    }
    setFilteredCars(results);
  }, [search, selectedBrand, selectedYear, cars]);

  const clearFilters = () => {
    setSearch("");
    setSelectedBrand("");
    setSelectedYear("");
    setFilteredCars(cars);
  };

  return (
    <main className="max-w-7xl mx-auto p-6 space-y-10">
      {/* Header */}
      <header className="text-center">
        <h1 className="text-4xl font-bold text-indigo-600">🚗 Car List</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Browse, search, and filter cars from the collection
        </p>
      </header>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-card p-4 rounded-2xl shadow border border-border">
        {/* Search Box */}
        <div className="relative w-full md:w-1/3">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by name or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-4 py-2"
          />
        </div>

        {/* Brand Filter */}
        <Select
        onValueChange={(value) => setSelectedBrand(value === "all" ? "" : value)}
        value={selectedBrand || "all"}
        >
        <SelectTrigger className="w-full md:w-1/4">
            <SelectValue placeholder="Select Brand" />
        </SelectTrigger>
        <SelectContent>
            <SelectItem value="all">All Brands</SelectItem>
            {brands.map((b: any) => (
            <SelectItem key={b.id} value={b.Name}>
                {b.Name}
            </SelectItem>
            ))}
        </SelectContent>
        </Select>

        {/* Year Filter */}
        <Select
        onValueChange={(value) => setSelectedYear(value === "all" ? "" : value)}
        value={selectedYear || "all"}
        >
        <SelectTrigger className="w-full md:w-1/4">
            <SelectValue placeholder="Select Year" />
        </SelectTrigger>
        <SelectContent>
            <SelectItem value="all">All Years</SelectItem>
            {years.map((y: any) => (
            <SelectItem key={y.id} value={y.releasedYear}>
                {y.releasedYear}
            </SelectItem>
            ))}
        </SelectContent>
        </Select>

        {/* Clear Filters */}
        <Button
          variant="outline"
          size="sm"
          onClick={clearFilters}
          className="text-sm flex items-center gap-1"
        >
          <X className="w-4 h-4" /> Clear
        </Button>
      </div>

      {/* Results */}
      {loading ? (
        <p className="text-center text-gray-500 mt-10">Loading cars...</p>
      ) : filteredCars.length === 0 ? (
        <p className="text-center text-gray-500 mt-10">No cars found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCars.map((car) => (
            <Link key={car.documentId} href={`/car/${car.documentId}`}>
            <CarCard car={car} />
          </Link>
          ))}
        </div>
      )}
    </main>
  );
}
