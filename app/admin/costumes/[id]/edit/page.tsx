"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function EditCostumePage() {
  const params = useParams();
  const router = useRouter();

  const id = params.id;

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    image: "",
    description: "",
    available: true,
  });

  useEffect(() => {
    loadCostume();
  }, []);

  async function loadCostume() {
    try {
      const res = await fetch(`/api/costumes/${id}`);

      const data = await res.json();

      if (data) {
        setForm({
          name: data.name || "",
          category: data.category || "",
          price: String(data.price || ""),
          image: data.image || "",
          description: data.description || "",
          available: data.available,
        });
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function updateCostume() {
    if (
      !form.name ||
      !form.category ||
      !form.price ||
      !form.description
    ) {
      alert("Please fill all required fields.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`/api/costumes/${id}`, {
        method: "PUT",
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
        alert("Costume updated successfully.");

        router.push("/admin/costumes");
      } else {
        alert(data.message || "Update failed.");
      }
    } catch (error) {
      console.error(error);

      alert("Something went wrong.");
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-black px-6 py-12 text-white">

      <div className="mx-auto max-w-3xl rounded-3xl bg-zinc-900 p-8 shadow-2xl">

        <div className="mb-8 flex items-center justify-between">

          <h1 className="text-4xl font-bold text-yellow-400">
            Edit Costume
          </h1>

          <Link
            href="/admin/costumes"
            className="rounded-lg bg-zinc-700 px-5 py-2 font-bold hover:bg-zinc-600"
          >
            Back
          </Link>

        </div>        <div className="space-y-5">

          <input
            type="text"
            placeholder="Costume Name"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
            className="w-full rounded-xl bg-black p-4 text-white outline-none"
          />

          <input
            type="text"
            placeholder="Category"
            value={form.category}
            onChange={(e) =>
              setForm({
                ...form,
                category: e.target.value,
              })
            }
            className="w-full rounded-xl bg-black p-4 text-white outline-none"
          />

          <input
            type="number"
            placeholder="Rental Price"
            value={form.price}
            onChange={(e) =>
              setForm({
                ...form,
                price: e.target.value,
              })
            }
            className="w-full rounded-xl bg-black p-4 text-white outline-none"
          />

          <input
            type="text"
            placeholder="Image URL"
            value={form.image}
            onChange={(e) =>
              setForm({
                ...form,
                image: e.target.value,
              })
            }
            className="w-full rounded-xl bg-black p-4 text-white outline-none"
          />

          {form.image ? (
            <img
              src={form.image}
              alt="Preview"
              className="h-64 w-full rounded-xl object-cover"
            />
          ) : (
            <div className="flex h-64 w-full items-center justify-center rounded-xl bg-zinc-800 text-gray-400">
              No Image Preview
            </div>
          )}

          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({
                ...form,
                description: e.target.value,
              })
            }
            className="h-40 w-full rounded-xl bg-black p-4 text-white outline-none"
          />

          <label className="flex items-center gap-3">

            <input
              type="checkbox"
              checked={form.available}
              onChange={(e) =>
                setForm({
                  ...form,
                  available: e.target.checked,
                })
              }
            />

            <span>Available for Booking</span>

          </label>

          <button
            type="button"
            onClick={updateCostume}
            disabled={loading}
            className="w-full rounded-xl bg-yellow-500 py-4 text-xl font-bold text-black transition hover:bg-yellow-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Updating..." : "Update Costume"}
          </button>

        </div>

      </div>

    </main>
  );
}