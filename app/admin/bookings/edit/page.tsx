"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function EditBookingPage() {
  const params = useParams();
  const router = useRouter();

  const id = params.id;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [booking, setBooking] = useState<any>(null);

  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    loadBooking();
  }, []);

  async function loadBooking() {
    try {
      const res = await fetch(`/api/bookings/${id}`);

      if (!res.ok) {
        alert("Booking not found");
        router.push("/admin/bookings");
        return;
      }

      const data = await res.json();

      setBooking(data);
      setStatus(data.status);

      setLoading(false);
    } catch (err) {
      console.error(err);
      alert("Failed to load booking");
      router.push("/admin/bookings");
    }
  }

  async function updateBooking() {
    setSaving(true);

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
        alert(data.message || "Update failed");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    }

    setSaving(false);
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-white">
        Loading booking...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black p-10 text-white">

      <div className="mx-auto max-w-3xl rounded-3xl bg-zinc-900 p-8 shadow-2xl">

        <div className="mb-8 flex items-center justify-between">

          <h1 className="text-4xl font-bold text-yellow-400">
            Update Booking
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
            <p className="text-sm text-gray-400">
              Customer
            </p>

            <p className="text-xl font-bold">
              {booking.name}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400">
              Costume
            </p>

            <p className="text-xl font-bold text-yellow-400">
              {booking.costume?.name}
            </p>
          </div>

          <div>
            <label className="mb-2 block text-lg font-bold">
              Booking Status
            </label>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full rounded-xl bg-black p-4 outline-none"
            >
              <option>Pending</option>
              <option>Confirmed</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </select>
          </div>

          <button
            onClick={updateBooking}
            disabled={saving}
            className="w-full rounded-xl bg-yellow-500 py-4 text-xl font-bold text-black hover:bg-yellow-400 disabled:opacity-50"
          >
            {saving ? "Updating..." : "Update Booking"}
          </button>

        </div>

      </div>

    </main>
  );
}