"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser, SignInButton } from "@clerk/nextjs";
import { fetchAPI } from "@/lib/api";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";

const STRAPI = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337/api";

export default function UploadPage() {
  const router = useRouter();
  const { isSignedIn } = useUser();

  const [loading, setLoading] = useState(false);
  const [brands, setBrands] = useState<any[]>([]);
  const [years, setYears] = useState<any[]>([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState("");
  const [isFeature, setIsFeature] = useState(false);
  const [brandId, setBrandId] = useState<string | number>("");
  const [yearId, setYearId] = useState<string | number>("");
  const [price, setPrice] = useState<number | "">("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  // Load brands & years
  useEffect(() => {
    async function load() {
      try {
        const b = await fetchAPI("/brands");
        const y = await fetchAPI("/released-years");
        setBrands(b ?? []);
        setYears(y ?? []);
      } catch (err) {
        console.error(err);
        alert("Failed to load dropdown data.");
      }
    }
    load();
  }, []);

  // preview when file change
  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  // If not signed in → show sign-in CTA instead of form
  if (!isSignedIn) {
    return (
      <main className="max-w-3xl mx-auto p-6">
        <h1 className="text-2xl font-semibold">You must sign in to upload a car</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Please sign in to access the Upload page.
        </p>
        <div className="mt-6">
          <SignInButton>
            <Button>Sign in</Button>
          </SignInButton>
        </div>
      </main>
    );
  }

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    setFile(f);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) return alert("Name is required.");
    if (!brandId) return alert("Please select a brand.");
    if (!yearId) return alert("Please select a released year.");

    setLoading(true);

    try {
      let uploadedId: number | null = null;

      // 1️⃣ Upload image (if exists)
      if (file) {
        const fd = new FormData();
        fd.append("files", file, file.name);

        const upRes = await fetch(`${STRAPI}/upload`, {
          method: "POST",
          body: fd,
        });

        if (!upRes.ok) {
          const txt = await upRes.text();
          throw new Error(`Upload failed: ${txt}`);
        }

        const upJson = await upRes.json();
        uploadedId = upJson?.data?.[0]?.id ?? null;
      }

      // 2️⃣ Create car entry
      const payload: any = {
        data: {
          name,
          description,
          color,
          isFeature,
          price: price === "" ? null : String(price),
          brand: brandId,
          released_year: yearId,
        },
      };

      if (uploadedId) payload.data.image = [{ id: uploadedId }];

      const createRes = await fetch(`${STRAPI}/cars`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!createRes.ok) {
        const errTxt = await createRes.text();
        throw new Error(`Create failed: ${errTxt}`);
      }

      alert("✅ Car uploaded successfully!");
      router.push("/car-list");
    } catch (err: any) {
      console.error(err);
      alert("❌ Failed to upload car. " + (err?.message || ""));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-semibold text-indigo-600 mb-2">Upload New Car</h1>
      <p className="text-sm text-muted-foreground mb-6">
        Add a new car to the collection. All fields required except image.
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-card p-6 rounded-2xl border border-border"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Car Name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Color</label>
            <Input
              value={color}
              onChange={(e) => setColor(e.target.value)}
              placeholder="white"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">Description</label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the car..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Brand</label>
            <Select
                onValueChange={(v) => setBrandId(v === "all" ? "" : v)}
                value={brandId ? String(brandId) : "all"}
                >
                <SelectTrigger>
                    <SelectValue placeholder="Choose brand" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All Brands</SelectItem>
                    {brands.map((b: any) => (
                    <SelectItem key={b.id} value={b.id}>
                        {b.Name}
                    </SelectItem>
                    ))}
                </SelectContent>
                </Select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Released Year</label>
            <Select
            onValueChange={(v) => setYearId(v === "all" ? "" : v)}
            value={yearId ? String(yearId) : "all"}
            >
            <SelectTrigger>
                <SelectValue placeholder="Choose year" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                {years.map((y: any) => (
                <SelectItem key={y.id} value={y.id}>
                    {y.releasedYear}
                </SelectItem>
                ))}
            </SelectContent>
            </Select>

          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Price</label>
            <Input
              value={price}
              onChange={(e: any) =>
                setPrice(e.target.value ? Number(e.target.value) : "")
              }
              placeholder="100000"
              type="number"
            />
          </div>

          <div className="flex items-center gap-3">
            <label className="block text-sm font-medium">Featured</label>
            <Switch
              checked={isFeature}
              onCheckedChange={(v: any) => setIsFeature(Boolean(v))}
            />
            <span className="text-sm text-muted-foreground">
              Mark as featured
            </span>
          </div>
        </div>

        {/* File Upload */}
        <div>
          <label className="block text-sm font-medium mb-2">
            Image (optional)
          </label>
          <div className="flex items-center gap-4">
            <input type="file" accept="image/*" onChange={onFileChange} />
            {preview && (
              <img
                src={preview}
                alt="preview"
                className="w-28 h-20 object-cover rounded-md"
              />
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3">
          <Button
            variant="ghost"
            type="button"
            onClick={() => router.push("/car-list")}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? "Uploading..." : (
              <>
                <ArrowUp className="w-4 h-4 mr-2" /> Upload
              </>
            )}
          </Button>
        </div>
      </form>
    </main>
  );
}
