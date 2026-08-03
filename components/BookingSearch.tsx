"use client";

import { useState } from "react";

type Props = {
  onSearch: (value: string) => void;
};

export default function BookingSearch({ onSearch }: Props) {
  const [search, setSearch] = useState("");

  return (
    <div className="mb-6">
      <input
        type="text"
        placeholder="Search customer, mobile, email..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          onSearch(e.target.value);
        }}
        className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-5 py-3 text-white outline-none focus:border-yellow-500"
      />
    </div>
  );
}