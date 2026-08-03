import Link from "next/link";

export default function BookingSuccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-6 text-white">

      <div className="w-full max-w-2xl rounded-3xl bg-zinc-900 p-12 text-center shadow-2xl">

        <div className="mb-8 text-7xl">
          ✅
        </div>

        <h1 className="text-5xl font-bold text-yellow-400">
          Booking Successful!
        </h1>

        <p className="mt-6 text-lg text-gray-300">
          Thank you for choosing CA Fashion & Academy.
        </p>

        <p className="mt-2 text-gray-400">
          Your booking has been received successfully.
        </p>

        <div className="mt-10 rounded-2xl bg-black p-6">

          <h2 className="mb-4 text-2xl font-bold text-yellow-400">
            What happens next?
          </h2>

          <div className="space-y-3 text-left text-gray-300">

            <p>✔ Our team will review your booking.</p>

            <p>✔ We will contact you shortly.</p>

            <p>✔ Please keep your phone available.</p>

            <p>✔ Bring a valid ID when collecting the costume.</p>

          </div>

        </div>

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:justify-center">

          <Link
            href="/costumes"
            className="rounded-xl bg-yellow-500 px-8 py-4 font-bold text-black transition hover:bg-yellow-400"
          >
            Browse More Costumes
          </Link>

          <Link
            href="/"
            className="rounded-xl bg-zinc-700 px-8 py-4 font-bold transition hover:bg-zinc-600"
          >
            Back to Home
          </Link>

        </div>

      </div>

    </main>
  );
}