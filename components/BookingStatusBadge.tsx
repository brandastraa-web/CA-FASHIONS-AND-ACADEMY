type Props = {
  status: string;
};

export default function BookingStatusBadge({ status }: Props) {
  switch (status) {
    case "Pending":
      return (
        <span className="rounded-full bg-yellow-500 px-4 py-2 text-sm font-bold text-black">
          Pending
        </span>
      );

    case "Confirmed":
      return (
        <span className="rounded-full bg-blue-600 px-4 py-2 text-sm font-bold">
          Confirmed
        </span>
      );

    case "Completed":
      return (
        <span className="rounded-full bg-green-600 px-4 py-2 text-sm font-bold">
          Completed
        </span>
      );

    case "Cancelled":
      return (
        <span className="rounded-full bg-red-600 px-4 py-2 text-sm font-bold">
          Cancelled
        </span>
      );

    default:
      return (
        <span className="rounded-full bg-zinc-600 px-4 py-2 text-sm font-bold">
          Unknown
        </span>
      );
  }
}