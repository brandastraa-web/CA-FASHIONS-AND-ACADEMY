"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddCostumePage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const costume = {
      name: formData.get("name"),
      category: formData.get("category"),
      price: formData.get("price"),
      image: formData.get("image"),
      description: formData.get("description"),
    };

    const res = await fetch("/api/costumes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(costume),
    });

    setLoading(false);

    if (res.ok) {
      alert("Costume Added Successfully!");
      router.push("/admin");
    } else {
      alert("Failed to add costume.");
    }
  }

  return (
    <main className="min-h-screen bg-black text-white py-10 px-6">
      <div className="mx-auto max-w-2xl rounded-2xl bg-zinc-900 p-8">
        <h1 className="mb-8 text-center text-4xl font-bold text-yellow-400">
          Add Costume
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            name="name"
            placeholder="Costume Name"
            required
            className="w-full rounded-lg bg-black border border-gray-700 p-3"
          />

          <input
            name="category"
            placeholder="Category"
            required
            className="w-full rounded-lg bg-black border border-gray-700 p-3"
          />

          <input
            name="price"
            type="number"
            placeholder="Price"
            required
            className="w-full rounded-lg bg-black border border-gray-700 p-3"
          />

          <input
            name="image"
            placeholder="Image URL"
            required
            className="w-full rounded-lg bg-black border border-gray-700 p-3"
          />

          <textarea
            name="description"
            rows={5}
            placeholder="Description"
            required
            className="w-full rounded-lg bg-black border border-gray-700 p-3"
          />

          <button
            disabled={loading}
            className="w-full rounded-lg bg-yellow-500 py-3 text-lg font-bold text-black hover:bg-yellow-400"
          >
            {loading ? "Saving..." : "Add Costume"}
          </button>

        </form>
      </div>
    </main>
  );
}