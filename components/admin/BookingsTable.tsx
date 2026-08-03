"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Booking = {
  id: number;
  name: string;
  mobile: string;
  email: string;
  rentalDate: string | Date;
  returnDate: string | Date;
  paymentId: string | null;
  status: string;
  costume: {
    id: number;
    name: string;
    category: string;
    price: number;
  };
};

type Props = {
  bookings: Booking[];
};

export default function BookingsTable({ bookings }: Props) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [payment, setPayment] = useState("All");

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const normalizedSearch = search.toLowerCase();

      const matchesSearch =
        booking.name.toLowerCase().includes(normalizedSearch) ||
        booking.mobile.includes(search) ||
        booking.email.toLowerCase().includes(normalizedSearch) ||
        booking.costume.name.toLowerCase().includes(normalizedSearch);

      const matchesStatus =
        status === "All" || booking.status === status;

      const matchesPayment =
        payment === "All" ||
        (payment === "Paid"
          ? Boolean(booking.paymentId)
          : !booking.paymentId);

      return matchesSearch && matchesStatus && matchesPayment;
    });
  }, [bookings, search, status, payment]);

  return (
    <>
      <div className="mb-8 grid gap-4 md:grid-cols-3">
        <input
          type="text"
          placeholder="Search customer, mobile, email or costume..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="rounded-xl bg-zinc-900 p-4 text-white outline-none ring-1 ring-zinc-700 focus:ring-yellow-400"
        />

        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-xl bg-zinc-900 p-4 text-white outline-none ring-1 ring-zinc-700"
        >
          <option>All</option>
          <option>Pending</option>
          <option>Confirmed</option>
          <option>Completed</option>
          <option>Cancelled</option>
        </select>

        <select
          value={payment}
          onChange={(event) => setPayment(event.target.value)}
          className="rounded-xl bg-zinc-900 p-4 text-white outline-none ring-1 ring-zinc-700"
        >
          <option>All</option>
          <option>Paid</option>
          <option>Pending</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl bg-zinc-900 shadow-xl">
        <table className="w-full min-w-[900px]">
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
            {filteredBookings.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-10 text-center text-gray-400">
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
                    <p className="font-bold">{booking.name}</p>
                    <p className="text-sm text-gray-400">{booking.mobile}</p>
                    <p className="text-sm text-gray-500">{booking.email}</p>
                  </td>

                  <td className="p-4">
                    <p className="font-semibold text-yellow-400">
                      {booking.costume.name}
                    </p>
                    <p className="text-sm text-gray-400">
                      {booking.costume.category}
                    </p>
                  </td>

                  <td className="p-4">
                    {new Date(booking.rentalDate).toLocaleDateString()}
                  </td>

                  <td className="p-4">
                    {new Date(booking.returnDate).toLocaleDateString()}
                  </td>

                  <td className="p-4">
                    {booking.paymentId ? (
                      <span className="font-semibold text-green-400">Paid</span>
                    ) : (
                      <span className="font-semibold text-red-400">Pending</span>
                    )}
                  </td>

                  <td className="p-4">
                    <span className="font-semibold text-blue-400">
                      {booking.status}
                    </span>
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
    </>
  );
}
