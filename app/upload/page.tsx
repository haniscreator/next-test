"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337/api";
const STRAPI_TOKEN = process.env.NEXT_PUBLIC_STRAPI_TOKEN || "";

export default function UploadCarPage() {
  const router = useRouter();
  const { isSignedIn } = useUser();
  const [brands, setBrands] = useState<any[]>([]);
  const [years, setYears] = useState<any[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    description: "",
    color: "",
    price: "",
    isFeature: false,
    brand: "",
    released_year: "",
    image: null as File | null,
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchOptions = async () => {
      const [brandsRes, yearsRes] = await Promise.all([
        fetch(`${STRAPI_URL}/brands`).then((res) => res.json()),
        fetch(`${STRAPI_URL}/released-years`).then((res) => res.json()),
      ]);
      setBrands(brandsRes.data || []);
      setYears(yearsRes.data || []);
    };
    fetchOptions();
  }, []);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: any) => {
    setForm((prev) => ({ ...prev, image: e.target.files?.[0] || null }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setMessage("");
    setIsUploading(true);

    try {
      let uploadedImageId: number | null = null;

      // 1️⃣ Upload image first
      if (form.image) {
        const fd = new FormData();
        fd.append("files", form.image);

        const uploadRes = await fetch(`${STRAPI_URL.replace("/api", "")}/api/upload`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${STRAPI_TOKEN}`,
          },
          body: fd,
        });

        if (!uploadRes.ok) {
          const errorText = await uploadRes.text();
          throw new Error(`Upload failed: ${errorText}`);
        }

        const uploaded = await uploadRes.json();
        const documentId = uploaded?.[0]?.documentId;

        // 2️⃣ Refetch uploaded image to get numeric ID
        const fileRes = await fetch(
          `${STRAPI_URL.replace("/api", "")}/api/upload/files?filters[documentId][$eq]=${documentId}`,
          {
            headers: {
              Authorization: `Bearer ${STRAPI_TOKEN}`,
            },
          }
        );

        if (!fileRes.ok) {
          const errText = await fileRes.text();
          throw new Error(`Image refetch failed: ${errText}`);
        }

        const fileData = await fileRes.json();
        uploadedImageId = fileData?.[0]?.id;
      }

      // 3️⃣ Build payload
      const payload = {
        data: {
          name: form.name,
          description: form.description,
          color: form.color,
          price: form.price,
          isFeature: form.isFeature,
          brand: form.brand ? { connect: [form.brand] } : undefined,
          released_year: form.released_year ? { connect: [form.released_year] } : undefined,
          image: uploadedImageId ? uploadedImageId : undefined,
        },
      };

      // 4️⃣ Create car entry
      const res = await fetch(`${STRAPI_URL}/cars`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${STRAPI_TOKEN}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Car creation failed: ${text}`);
      }

      setMessage("✅ Car uploaded successfully!");
      window.alert("✅ Car uploaded successfully!");

      // Reset form
      setForm({
        name: "",
        description: "",
        color: "",
        price: "",
        isFeature: false,
        brand: "",
        released_year: "",
        image: null,
      });

      // 5️⃣ Redirect after success
      router.push("/car-list");
    } catch (err: any) {
      console.error(err);
      setMessage(`❌ Failed to upload car. ${err.message}`);
      window.alert(`❌ Failed to upload car. ${err.message}`);
    } finally {
      setIsUploading(false);
    }
  };

  if (!isSignedIn) return <div className="p-10 text-center text-gray-500">Please log in first.</div>;

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-gray-900 rounded-xl shadow">
      <h1 className="text-2xl font-bold mb-6">Upload New Car</h1>

      {message && <div className="mb-4 text-sm p-3 rounded bg-gray-100 dark:bg-gray-800">{message}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input name="name" placeholder="Car Name" value={form.name} onChange={handleChange} required />
        <Textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} rows={3} />
        <Input name="color" placeholder="Color" value={form.color} onChange={handleChange} />
        <Input type="number" name="price" placeholder="Price" value={form.price} onChange={handleChange} />

        <div className="flex items-center gap-2">
          <Switch checked={form.isFeature} onCheckedChange={(v) => setForm((p) => ({ ...p, isFeature: v }))} />
          <label>Is Featured?</label>
        </div>

        {/* Brand dropdown */}
        <Select onValueChange={(v) => setForm((p) => ({ ...p, brand: v }))} value={form.brand || ""}>
          <SelectTrigger>
            <SelectValue placeholder="Select Brand" />
          </SelectTrigger>
          <SelectContent className="bg-white dark:bg-gray-800 shadow-md rounded-md">
            {brands.map((b) => (
              <SelectItem key={b.id} value={b.documentId}>
                {b.Name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Year dropdown */}
        <Select onValueChange={(v) => setForm((p) => ({ ...p, released_year: v }))} value={form.released_year || ""}>
          <SelectTrigger>
            <SelectValue placeholder="Select Year" />
          </SelectTrigger>
          <SelectContent className="bg-white dark:bg-gray-800 shadow-md rounded-md">
            {years.map((y) => (
              <SelectItem key={y.id} value={y.documentId}>
                {y.releasedYear}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Input type="file" accept="image/*" onChange={handleImageChange} />

        <Button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-60 disabled:cursor-not-allowed"
          disabled={isUploading}
        >
          {isUploading ? "Uploading..." : "Upload Car"}
        </Button>
      </form>
    </div>
  );
}
