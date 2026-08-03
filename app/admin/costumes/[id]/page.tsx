import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function CostumeDetailsPage({
  params,
}: Props) {
  const { id } = await params;

  const costume = await prisma.costume.findUnique({
    where: {
      id: Number(id),
    },
  });

  if (!costume) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black px-6 py-12 text-white">

      <div className="mx-auto max-w-7xl">

        <Link
          href="/costumes"
          className="mb-8 inline-block rounded-lg bg-zinc-800 px-5 py-2 font-bold hover:bg-zinc-700"
        >
          ← Back to Collection
        </Link>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Image */}

          <div>

            {costume.image ? (
              <img
                src={costume.image}
                alt={costume.name}
                className="h-[650px] w-full rounded-3xl object-cover"
              />
            ) : (
              <div className="flex h-[650px] items-center justify-center rounded-3xl bg-zinc-900">
                No Image
              </div>
            )}

          </div>

          {/* Details */}

          <div>

            <p className="text-yellow-400 text-lg">
              {costume.category}
            </p>

            <h1 className="mt-3 text-5xl font-bold">
              {costume.name}
            </h1>

            <p className="mt-8 text-4xl font-bold text-green-400">
              ₹{costume.price}
              <span className="ml-2 text-lg text-gray-400">
                / Day
              </span>
            </p>

            <div className="mt-8 rounded-2xl bg-zinc-900 p-6">
              <h2 className="mb-3 text-2xl font-bold text-yellow-400">
                Description
              </h2>

              <p className="leading-8 text-gray-300">
                {costume.description}
              </p>
            </div>

            <div className="mt-8">

              {costume.available ? (
                <span className="rounded-full bg-green-600 px-5 py-3 font-bold">
                  Available for Booking
                </span>
              ) : (
                <span className="rounded-full bg-red-600 px-5 py-3 font-bold">
                  Currently Unavailable
                </span>
              )}

            </div>

            {costume.available && (
              <Link
                href={`/booking?costumeId=${costume.id}`}
                className="mt-10 inline-block rounded-xl bg-yellow-500 px-10 py-4 text-xl font-bold text-black transition hover:bg-yellow-400"
              >
                Book Now
              </Link>
            )}

          </div>

        </div>

      </div>

    </main>
  );
}