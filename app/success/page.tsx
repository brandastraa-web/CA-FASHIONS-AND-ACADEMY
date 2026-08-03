export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-6">
      <div className="max-w-lg rounded-3xl bg-zinc-900 p-10 text-center shadow-xl">

        <div className="text-7xl">✅</div>

        <h1 className="mt-6 text-4xl font-bold text-yellow-400">
          Booking Successful!
        </h1>

        <p className="mt-6 text-lg text-gray-300">
          Thank you for choosing our boutique.
          <br />
          Your costume has been reserved successfully.
        </p>

        <a
          href="/collection"
          className="mt-10 inline-block rounded-full bg-yellow-500 px-8 py-4 font-bold text-black transition hover:bg-yellow-400"
        >
          Continue Shopping
        </a>

      </div>
    </main>
  );
}