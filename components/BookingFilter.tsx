"use client";

type Props = {
  value: string;
  onChange: (status: string) => void;
};

export default function BookingFilter({
  value,
  onChange,
}: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3 text-white outline-none"
    >
      <option value="All">All Status</option>
      <option value="Pending">Pending</option>
      <option value="Confirmed">Confirmed</option>
      <option value="Completed">Completed</option>
      <option value="Cancelled">Cancelled</option>
    </select>
  );
}