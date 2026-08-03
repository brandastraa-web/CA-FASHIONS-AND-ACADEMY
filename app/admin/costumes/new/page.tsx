 "use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AddCostumePage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    image: "",
    description: "",
    available: true,
  });

  async function uploadImage(file: File) {
    try {
      setUploading(true);

      const fd = new FormData();
      fd.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: fd,
      });

      const data = await res.json();

      if (!data.success) {
        alert(data.message || "Upload failed.");
        return;
      }

      setForm((prev) => ({
        ...prev,
        image: data.imageUrl,
      }));

      alert("Image uploaded successfully.");
    } catch (err) {
      console.error(err);
      alert("Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  async function saveCostume() {
    if (!form.name || !form.category || !form.price || !form.description) {
      alert("Please fill all required fields.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/costumes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          category: form.category,
          price: Number(form.price),
          image: form.image,
          description: form.description,
          available: form.available,
        }),
      });

      const data = await res.json();

      if (data.success) {
        alert("Costume added successfully.");
        router.push("/admin/costumes");
      } else {
        alert(data.message || "Failed to save costume.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-black px-6 py-12 text-white">
      <div className="mx-auto max-w-3xl rounded-3xl bg-zinc-900 p-8 shadow-2xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-4xl font-bold text-yellow-400">Add Costume</h1>
          <Link
            href="/admin/costumes"
            className="rounded-lg bg-zinc-700 px-5 py-2 font-bold hover:bg-zinc-600"
          >
            Back
          </Link>
        </div>

        <div className="space-y-5">
          <input type="text" placeholder="Costume Name" value={form.name}
            onChange={(e)=>setForm({...form,name:e.target.value})}
            className="w-full rounded-xl bg-black p-4 text-white outline-none"/>

          <input type="text" placeholder="Category" value={form.category}
            onChange={(e)=>setForm({...form,category:e.target.value})}
            className="w-full rounded-xl bg-black p-4 text-white outline-none"/>

          <input type="number" placeholder="Rental Price" value={form.price}
            onChange={(e)=>setForm({...form,price:e.target.value})}
            className="w-full rounded-xl bg-black p-4 text-white outline-none"/>

          <input
            type="file"
            accept="image/*"
            onChange={(e)=>{
              const file=e.target.files?.[0];
              if(file) uploadImage(file);
            }}
            className="w-full rounded-xl bg-black p-4 text-white"
          />

          {uploading && <p className="text-yellow-400">Uploading image...</p>}

          {form.image && (
            <img
              src={form.image}
              alt="Preview"
              className="h-60 w-full rounded-xl object-cover"
            />
          )}

          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e)=>setForm({...form,description:e.target.value})}
            className="h-40 w-full rounded-xl bg-black p-4 text-white outline-none"
          />

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={form.available}
              onChange={(e)=>setForm({...form,available:e.target.checked})}
            />
            <span>Available for Booking</span>
          </label>

          <button
            type="button"
            onClick={saveCostume}
            disabled={loading || uploading}
            className="w-full rounded-xl bg-yellow-500 py-4 text-xl font-bold text-black hover:bg-yellow-400 disabled:opacity-60"
          >
            {loading ? "Saving..." : uploading ? "Uploading..." : "Save Costume"}
          </button>
        </div>
      </div>
    </main>
  );
}
