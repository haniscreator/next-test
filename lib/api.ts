// 

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337/api";

export async function fetchAPI(path: string) {
  try {
    // Ensure no double "api/api" mistake
    const cleanPath = path.startsWith("/api") ? path.replace("/api", "") : path;
    const url = `${STRAPI_URL}${cleanPath.startsWith("/") ? "" : "/"}${cleanPath}`;

    const res = await fetch(url, {
      headers: { "Content-Type": "application/json" },
      cache: "no-store", // disable caching for real-time freshness
    });

    if (!res.ok) {
      console.error("❌ Strapi API error:", res.status, res.statusText);
      throw new Error(`Strapi error ${res.status}`);
    }

    const data = await res.json();

    // Strapi v5 returns `{ data: [...] }`
    return data.data ?? data;
  } catch (err) {
    console.error("❌ Fetch API error:", err);
    return [];
  }
}
