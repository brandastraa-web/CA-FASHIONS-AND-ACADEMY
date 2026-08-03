import prisma from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import DeleteBookingButton from "@/components/DeleteBookingButton";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function BookingDetailsPage({ params }: PageProps) {
  const { id } = await params;

  const booking = await prisma.booking.findUnique({
    where: {
      id: Number(id),
    },
    include: {
      costume: true,
    },
  });

  if (!booking) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black p-10 text-white">
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-5xl font-bold text-yellow-400">
            Booking Details
          </h1>

          <p className="mt-2 text-gray-400">
            Complete information about this booking.
          </p>
        </div>

        <Link
          href="/admin/bookings"
          className="rounded-xl bg-zinc-800 px-6 py-3 font-bold hover:bg-zinc-700"
        >
          ← Back
        </Link>
      </div>

      <div className="mb-8 grid gap-6 md:grid-cols-4">
        <div className="rounded-2xl bg-zinc-900 p-6">
          <p className="text-gray-400">Booking ID</p>

          <h2 className="mt-2 text-3xl font-bold text-yellow-400">
            #{booking.id}
          </h2>
        </div>

        <div className="rounded-2xl bg-zinc-900 p-6">
          <p className="text-gray-400">Amount</p>

          <h2 className="mt-2 text-3xl font-bold text-green-400">
            ₹{booking.costume.price}
          </h2>
        </div>

        <div className="rounded-2xl bg-zinc-900 p-6">
          <p className="text-gray-400">Status</p>

          <h2 className="mt-2 text-2xl font-bold text-blue-400">
            {booking.status}
          </h2>
        </div>

        <div className="rounded-2xl bg-zinc-900 p-6">
          <p className="text-gray-400">Payment</p>

          <h2 className="mt-2 text-2xl font-bold">
            {booking.paymentId ? (
              <span className="text-green-400">Paid</span>
            ) : (
              <span className="text-red-400">Pending</span>
            )}
          </h2>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl bg-zinc-900 p-8 shadow-xl">
          <h2 className="mb-6 text-3xl font-bold text-yellow-400">
            Customer Information
          </h2>

          <div className="space-y-5">
            <div>
              <p className="text-gray-400">Customer Name</p>
              <p className="text-xl font-bold">{booking.name}</p>
            </div>

            <div>
              <p className="text-gray-400">Mobile Number</p>
              <p>{booking.mobile}</p>
            </div>

            <div>
              <p className="text-gray-400">Email Address</p>
              <p className="break-all">{booking.email}</p>
            </div>

            <div>
              <p className="text-gray-400">Rental Date</p>
              <p>{booking.rentalDate.toLocaleDateString()}</p>
            </div>

            <div>
              <p className="text-gray-400">Return Date</p>
              <p>{booking.returnDate.toLocaleDateString()}</p>
            </div>

            <div>
              <p className="text-gray-400">Customer Message</p>

              <div className="mt-2 rounded-xl bg-black p-4 text-gray-300">
                {booking.message || "No message provided."}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-zinc-900 p-8 shadow-xl">
          <h2 className="mb-6 text-3xl font-bold text-yellow-400">
            Costume & Payment
          </h2>

          <div className="space-y-5">
            <div>
              <p className="text-gray-400">Costume</p>
              <p className="text-xl font-bold">{booking.costume.name}</p>
            </div>

            <div>
              <p className="text-gray-400">Category</p>
              <p>{booking.costume.category}</p>
            </div>

            <div>
              <p className="text-gray-400">Order ID</p>
              <p className="break-all">{booking.orderId || "Not available"}</p>
            </div>

            <div>
              <p className="text-gray-400">Payment ID</p>
              <p className="break-all">
                {booking.paymentId || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-gray-400">Booked On</p>
              <p>{booking.createdAt.toLocaleDateString()}</p>
            </div>

            <DeleteBookingButton id={booking.id} />
          </div>
        </div>
      </div>
    </main>
  );
}
