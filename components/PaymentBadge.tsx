type Props = {
  paid: boolean;
};

export default function PaymentBadge({ paid }: Props) {
  return paid ? (
    <span className="rounded-full bg-green-600 px-4 py-2 text-sm font-bold">
      Paid
    </span>
  ) : (
    <span className="rounded-full bg-red-600 px-4 py-2 text-sm font-bold">
      Pending
    </span>
  );
}