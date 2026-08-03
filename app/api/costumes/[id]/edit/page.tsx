"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function EditBookingPage() {
  const params = useParams();
  const router = useRouter();

  const id = params.id as string;

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    loadBooking();
  }, []);

  async function loadBooking() {
    try {
      const res = await fetch(`/api/bookings/${id}`);

      if (!res.ok) {
        alert("Booking not found.");
        router.push("/admin/bookings");
        return;
      }

      const booking = await res.json();

      setStatus(booking.status);
    } catch (err) {
      console.error(err);
    }
  }

  async function updateStatus() {
    setLoading(true);

    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status,
        }),
      });

      const data = await res.json();

      if (data.success) {
        alert("Booking updated successfully.");
        router.push(`/admin/bookings/${id}`);
      } else {
        alert(data.message || "Update failed.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-black px-6 py-12 text-white">
      <div className="mx-auto max-w-2xl rounded-3xl bg-zinc-900 p-8 shadow-2xl">

        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-4xl font-bold text-yellow-400">
            Update Booking Status
          </h1>

          <Link
            href={`/admin/bookings/${id}`}
            className="rounded-lg bg-zinc-700 px-5 py-2 font-bold hover:bg-zinc-600"
          >
            Back
          </Link>
        </div>

        <div className="space-y-6">

          <div>
            <label className="mb-2 block text-lg font-semibold">
              Booking Status
            </label>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full rounded-xl bg-black p-4 outline-none"
            >
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <button
            onClick={updateStatus}
            disabled={loading}
            className="w-full rounded-xl bg-yellow-500 py-4 text-xl font-bold text-black transition hover:bg-yellow-400 disabled:opacity-50"
          >
            {loading ? "Updating..." : "Update Booking"}
          </button>

        </div>
      </div>
    </main>
  );
}