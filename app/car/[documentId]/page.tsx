import Image from "next/image";
import Link from "next/link";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337/api";

async function getCar(documentId: string) {
  const res = await fetch(
    `${STRAPI_URL}/cars?filters[documentId][$eq]=${documentId}&populate=*`,
    { next: { revalidate: 60 } }
  );
  if (!res.ok) throw new Error("Failed to fetch car details");
  const data = await res.json();
  return data.data?.[0];
}

export default async function CarDetailPage(props: { params: Promise<{ documentId: string }> }) {
  const { documentId } = await props.params;
  const car = await getCar(documentId);

  const imageUrl = car?.image?.url
    ? car.image.url.startsWith("http")
      ? car.image.url
      : `${STRAPI_URL.replace("/api", "")}${car.image.url}`
    : "https://via.placeholder.com/800x600?text=No+Image";

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Link href="/car-list" className="text-indigo-600 hover:underline text-sm">
        ← Back to Car List
      </Link>

      <div className="mt-6 bg-white dark:bg-gray-900 rounded-xl shadow overflow-hidden">
        {/* Car Image */}
        <div className="relative w-full h-80 md:h-[500px]">
          <Image
            src={imageUrl}
            alt={car.name}
            fill
            className="object-cover rounded-t-xl"
            priority
          />
        </div>

        {/* Car Details */}
        <div className="p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">{car.name}</h1>
            {car.isFeature && (
              <span className="px-3 py-1 text-sm rounded-full bg-yellow-400/20 text-yellow-600 font-medium">
                ⭐ Featured
              </span>
            )}
          </div>

          <p className="text-gray-600 dark:text-gray-300">{car.description}</p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
            <div className="p-3 rounded-md bg-gray-50 dark:bg-gray-800">
              <span className="text-sm text-gray-500">Brand</span>
              <p className="font-medium text-gray-800 dark:text-gray-200">
                {car.brand?.Name || "-"}
              </p>
            </div>
            <div className="p-3 rounded-md bg-gray-50 dark:bg-gray-800">
              <span className="text-sm text-gray-500">Year</span>
              <p className="font-medium text-gray-800 dark:text-gray-200">
                {car.released_year?.releasedYear || "-"}
              </p>
            </div>
            <div className="p-3 rounded-md bg-gray-50 dark:bg-gray-800">
              <span className="text-sm text-gray-500">Color</span>
              <p className="font-medium text-gray-800 dark:text-gray-200">
                {car.color || "-"}
              </p>
            </div>
            <div className="p-3 rounded-md bg-gray-50 dark:bg-gray-800">
              <span className="text-sm text-gray-500">Price</span>
              <p className="font-medium text-indigo-600 dark:text-indigo-400">
                ${car.price || "N/A"}
              </p>
            </div>
            <div className="p-3 rounded-md bg-gray-50 dark:bg-gray-800">
              <span className="text-sm text-gray-500">Created</span>
              <p className="font-medium text-gray-800 dark:text-gray-200">
                {new Date(car.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
