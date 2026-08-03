import { PrismaClient } from "@prisma/client";
import Link from "next/link";

const prisma = new PrismaClient();

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function CostumeDetails({ params }: Props) {
  const { id } = await params;

  const costume = await prisma.costume.findUnique({
    where: {
      id: parseInt(id),
    },
  });

  if (!costume) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-black text-white">
        <h1 className="text-3xl">Costume Not Found</h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white py-16 px-6">
      <div className="mx-auto max-w-6xl grid gap-12 md:grid-cols-2">
        <img
          src={costume.image}
          alt={costume.name}
          className="rounded-3xl w-full h-[600px] object-cover"
        />

        <div>
          <h1 className="text-5xl font-bold text-yellow-400">
            {costume.name}
          </h1>

          <p className="mt-4 text-xl text-gray-400">
            {costume.category}
          </p>

          <p className="mt-8">
            {costume.description}
          </p>

          <h2 className="mt-8 text-4xl text-green-400 font-bold">
            ₹{costume.price} / Day
          </h2>

          <Link
            href={`/booking?costumeId=${costume.id}`}
            className="mt-10 inline-block rounded-full bg-yellow-500 px-10 py-4 font-bold text-black"
          >
            Book Now
          </Link>
        </div>
      </div>
    </main>
  );
}