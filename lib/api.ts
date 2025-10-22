const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337/api";

/**
 * Generic Strapi fetch helper
 * - Handles Strapi v5 data format `{ data: [...] }`
 * - Works with query params like `?populate=image`
 */
export async function fetchAPI(path: string) {
  try {
    // Ensure proper slash handling
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    const url = `${STRAPI_URL}${cleanPath}`;

    const res = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      cache: "no-store", // always fresh data
    });

    if (!res.ok) {
      console.error("❌ Strapi API error:", res.status, res.statusText);
      throw new Error(`Strapi error ${res.status}`);
    }

    const data = await res.json();

    // Strapi returns data inside { data: [...] }
    return data.data ?? data;
  } catch (err) {
    console.error("❌ Fetch API error:", err);
    return [];
  }
}
