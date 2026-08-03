"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Costume = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  available: boolean;
};

export default function CostumesPage() {
  const [costumes, setCostumes] = useState<Costume[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCostumes();
  }, []);

  async function loadCostumes() {
    try {
      const res = await fetch("/api/costumes");
      const data = await res.json();
      setCostumes(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white py-16 px-6">
      <h1 className="mb-12 text-center text-5xl font-bold text-yellow-400">
        Our Costume Collection
      </h1>

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : (
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-3">
          {costumes.map((costume) => (
            <div
              key={costume.id}
              className="overflow-hidden rounded-2xl bg-zinc-900"
            >
              <img
                src={costume.image}
                alt={costume.name}
                className="h-80 w-full object-cover"
              />

              <div className="p-6">
                <h2 className="text-2xl font-bold text-yellow-400">
                  {costume.name}
                </h2>

                <p className="mt-2">{costume.category}</p>

                <p className="mt-4">
                  ₹{costume.price} / Day
                </p>

                <Link
                  href={`/costumes/${costume.id}`}
                  className="mt-6 block rounded-full bg-yellow-500 py-3 text-center font-bold text-black"
                >
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}