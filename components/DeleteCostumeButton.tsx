"use client";

import { useRouter } from "next/navigation";

type Props = {
  id: number;
};

export default function DeleteCostumeButton({ id }: Props) {
  const router = useRouter();

  async function deleteCostume() {
    const ok = confirm(
      "Are you sure you want to delete this costume?"
    );

    if (!ok) return;

    try {
      const res = await fetch(`/api/costumes/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (data.success) {
        alert("Costume deleted successfully.");
        router.refresh();
      } else {
        alert(data.message || "Delete failed.");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    }
  }

  return (
    <button
      onClick={deleteCostume}
      className="rounded-lg bg-red-600 px-4 py-2 text-sm font-bold transition hover:bg-red-500"
    >
      Delete
    </button>
  );
}