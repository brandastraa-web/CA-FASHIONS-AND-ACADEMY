"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import BookingSearch from "@/components/BookingSearch";
import BookingFilter from "@/components/BookingFilter";
import BookingStatusBadge from "@/components/BookingStatusBadge";
import PaymentBadge from "@/components/PaymentBadge";
import DeleteBookingButton from "@/components/DeleteBookingButton";

type Booking = {
  id: number;
  name: string;
  mobile: string;
  email: string;
  rentalDate: string;
  returnDate: string;
  paymentId: string | null;
  status: string;
  costume: {
    name: string;
    category: string;
  };
};

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  useEffect(() => {
    loadBookings();
  }, []);

  async function loadBookings() {
    try {
      const res = await fetch("/api/bookings");
      const data = await res.json();
      setBookings(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const matchesSearch =
        booking.name.toLowerCase().includes(search.toLowerCase()) ||
        booking.mobile.toLowerCase().includes(search.toLowerCase()) ||
        booking.email.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "All" || booking.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [bookings, search, status]);

  return (
    <main className="min-h-screen bg-black p-10 text-white">
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-5xl font-bold text-yellow-400">
            Booking Management
          </h1>

          <p className="mt-2 text-gray-400">
            View and manage customer bookings.
          </p>
        </div>

        <Link
          href="/admin"
          className="rounded-xl bg-zinc-800 px-6 py-3 font-bold hover:bg-zinc-700"
        >
          Dashboard
        </Link>
      </div>

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <BookingSearch onSearch={setSearch} />
        <BookingFilter
          value={status}
          onChange={setStatus}
        />
      </div>

      <div className="overflow-hidden rounded-2xl bg-zinc-900 shadow-xl">
        <table className="w-full">
          <thead className="bg-zinc-800">
            <tr>
              <th className="p-4 text-left">Customer</th>
              <th className="p-4 text-left">Costume</th>
              <th className="p-4 text-left">Rental</th>
              <th className="p-4 text-left">Return</th>
              <th className="p-4 text-left">Payment</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan={7}
                  className="p-10 text-center"
                >
                  Loading...
                </td>
              </tr>
            ) : filteredBookings.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="p-10 text-center text-gray-400"
                >
                  No bookings found.
                </td>
              </tr>
            ) : (
              filteredBookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="border-t border-zinc-800 hover:bg-zinc-800/50"
                >
                  <td className="p-4">
                    <div className="font-bold">
                      {booking.name}
                    </div>

                    <div className="text-sm text-gray-400">
                      {booking.mobile}
                    </div>

                    <div className="text-sm text-gray-500">
                      {booking.email}
                    </div>
                  </td>

                  <td className="p-4">
                    <div className="font-semibold text-yellow-400">
                      {booking.costume.name}
                    </div>

                    <div className="text-sm text-gray-400">
                      {booking.costume.category}
                    </div>
                  </td>

                  <td className="p-4">
                    {new Date(
                      booking.rentalDate
                    ).toLocaleDateString()}
                  </td>

                  <td className="p-4">
                    {new Date(
                      booking.returnDate
                    ).toLocaleDateString()}
                  </td>

                  <td className="p-4">
                    <PaymentBadge
                      paid={!!booking.paymentId}
                    />
                  </td>

                  <td className="p-4">
                    <BookingStatusBadge
                      status={booking.status}
                    />
                  </td>

                  <td className="p-4 text-center">
                    <Link
                      href={`/admin/bookings/${booking.id}`}
                      className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold hover:bg-blue-500"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}