export async function fetchAPI(endpoint: string) {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:1337/api";
    const res = await fetch(`${baseUrl}${endpoint}?populate=*`, {
      cache: "no-store",
    });
  
    if (!res.ok) {
      console.error("Strapi API error:", res.status, res.statusText);
      throw new Error(`Failed to fetch data from ${endpoint}`);
    }
  
    const data = await res.json();
    return data.data;
  }
  