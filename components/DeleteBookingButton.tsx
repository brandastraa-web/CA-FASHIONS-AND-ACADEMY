"use client";

import { useRouter } from "next/navigation";

type Props = {
  id: number;
};

export default function DeleteBookingButton({ id }: Props) {
  const router = useRouter();

  async function deleteBooking() {
    const ok = confirm(
      "Are you sure you want to delete this booking?"
    );

    if (!ok) return;

    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (data.success) {
        alert("Booking deleted successfully.");
        router.refresh();
      } else {
        alert(data.message || "Delete failed.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }
  }

  return (
    <button
      onClick={deleteBooking}
      className="rounded-lg bg-red-600 px-4 py-2 text-sm font-bold transition hover:bg-red-500"
    >
      Delete
    </button>
  );
}