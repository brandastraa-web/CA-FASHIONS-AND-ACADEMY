import prisma from "@/lib/prisma";
import Link from "next/link";
import Image from "next/image";
import DeleteCostumeButton from "@/components/DeleteCostumeButton";
import LogoutButton from "@/components/LogoutButton";

export default async function AdminCostumesPage() {
  const costumes = await prisma.costume.findMany({
    orderBy: {
      id: "desc",
    },
  });

  return (
    <main className="min-h-screen bg-black p-10 text-white">
      {/* Header */}

      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-5xl font-bold text-yellow-400">
            Costume Management
          </h1>

          <p className="mt-2 text-gray-400">
            Add, edit and manage your costume collection.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <LogoutButton />

          <Link
            href="/admin/costumes/new"
            className="rounded-xl bg-yellow-500 px-6 py-3 font-bold text-black transition hover:bg-yellow-400"
          >
            + Add Costume
          </Link>
        </div>
      </div>

      {/* Table */}

      <div className="overflow-hidden rounded-2xl bg-zinc-900 shadow-xl">
        <table className="w-full">
          <thead className="bg-zinc-800">
            <tr>
              <th className="p-4 text-left">Image</th>
              <th className="p-4 text-left">Costume</th>
              <th className="p-4 text-left">Category</th>
              <th className="p-4 text-left">Price</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {costumes.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="p-10 text-center text-gray-400"
                >
                  No costumes found.
                </td>
              </tr>
            ) : (
              costumes.map((costume) => (
                <tr
                  key={costume.id}
                  className="border-t border-zinc-800 hover:bg-zinc-800/50"
                >
                  {/* Image */}

                  <td className="p-4">
                    {costume.image ? (
                      <Image
                        src={costume.image}
                        alt={costume.name}
                        width={80}
                        height={80}
                        className="h-20 w-20 rounded-xl object-cover"
                        unoptimized
                      />
                    ) : (
                      <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-zinc-800 text-xs text-gray-400">
                        No Image
                      </div>
                    )}
                  </td>

                  {/* Costume */}

                  <td className="p-4">
                    <div className="text-lg font-bold">
                      {costume.name}
                    </div>

                    <div className="mt-1 line-clamp-2 text-sm text-gray-400">
                      {costume.description}
                    </div>
                  </td>

                  {/* Category */}

                  <td className="p-4">
                    {costume.category}
                  </td>

                  {/* Price */}

                  <td className="p-4 font-bold text-green-400">
                    ₹{costume.price}
                  </td>

                  {/* Status */}

                  <td className="p-4">
                    {costume.available ? (
                      <span className="rounded-full bg-green-600 px-4 py-2 text-sm font-bold">
                        Available
                      </span>
                    ) : (
                      <span className="rounded-full bg-red-600 px-4 py-2 text-sm font-bold">
                        Unavailable
                      </span>
                    )}
                  </td>

                  {/* Actions */}

                  <td className="p-4">
                    <div className="flex justify-center gap-2">
                      <Link
                        href={`/admin/costumes/${costume.id}/edit`}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold transition hover:bg-blue-500"
                      >
                        Edit
                      </Link>

                      <DeleteCostumeButton
                        id={costume.id}
                      />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}

      <div className="mt-8 flex gap-4">
        <Link
          href="/admin"
          className="rounded-xl bg-zinc-800 px-6 py-3 font-bold text-white transition hover:bg-zinc-700"
        >
          ← Back to Dashboard
        </Link>
      </div>
    </main>
  );
}