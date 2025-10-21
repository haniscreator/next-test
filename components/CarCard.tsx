import { Card, CardContent } from "@/components/ui/card";

export default function CarCard({ car }: any) {
  const img = car.image?.url || car.image?.formats?.medium?.url;

  return (
    <Card className="overflow-hidden hover:shadow-lg transition border border-gray-100 dark:border-gray-800">
      {img && (
        <img
          src={img}
          alt={car.name}
          className="w-full h-48 object-cover"
        />
      )}
      <CardContent className="p-4 space-y-1">
        <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-100">
          {car.name}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">{car.brand?.Name}</p>
        {car.color && (
          <p className="text-xs text-gray-400">Color: {car.color}</p>
        )}
      </CardContent>
    </Card>
  );
}
