"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Script from "next/script";

type Costume = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
};

export default function BookingClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const costumeId = searchParams.get("costumeId");

  const [loading, setLoading] = useState(false);
  const [costume, setCostume] = useState<Costume | null>(null);
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    rentalDate: "",
    returnDate: "",
    message: "",
  });

  useEffect(() => {
    if (costumeId) {
      loadCostume();
    }
  }, [costumeId]);

  async function loadCostume() {
    try {
      const res = await fetch("/api/costumes");
      const data = await res.json();
      const selected = data.find((item: Costume) => item.id === Number(costumeId));
      setCostume(selected ?? null);
    } catch (error) {
      console.error(error);
    }
  }

  async function payNow() {
    if (!costume) {
      alert("Costume not found.");
      return;
    }

    if (!form.name || !form.mobile || !form.email || !form.rentalDate || !form.returnDate) {
      alert("Please fill all required fields.");
      return;
    }

    setLoading(true);

    try {
      const paymentResponse = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: costume.price }),
      });

      const payment = await paymentResponse.json();

      if (!payment.success) {
        setLoading(false);
        alert(payment.message || "Unable to create payment order.");
        return;
      }

      if (!(window as any).Razorpay) {
        setLoading(false);
        alert("Razorpay SDK not loaded.");
        return;
      }

      const options = {
        key: payment.key,
        amount: payment.order.amount,
        currency: payment.order.currency,
        name: "CA Fashion & Academy",
        description: costume.name,
        image: "/logo.png",
        order_id: payment.order.id,
        prefill: { name: form.name, email: form.email, contact: form.mobile },
        theme: { color: "#facc15" },
        handler: async function (response: any) {
          try {
            const bookingResponse = await fetch("/api/booking", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                costumeId: Number(costumeId),
                name: form.name,
                mobile: form.mobile,
                email: form.email,
                rentalDate: form.rentalDate,
                returnDate: form.returnDate,
                message: form.message,
                paymentId: response.razorpay_payment_id,
                orderId: response.razorpay_order_id,
              }),
            });

            const booking = await bookingResponse.json();

            if (booking.success) {
              setLoading(false);
              alert("Booking Successful!");
              router.push("/success");
            } else {
              setLoading(false);
              alert(booking.message || "Booking failed.");
            }
          } catch (error) {
            console.error(error);
            setLoading(false);
            alert("Booking failed.");
          }
        },
        modal: { ondismiss: function () { setLoading(false); } },
      };

      const razor = new (window as any).Razorpay(options);
      (razor as any).on("payment.failed", function (response: any) {
        console.error(response.error);
        setLoading(false);
        alert(response.error.description ?? "Payment failed. Please try again.");
      });

      razor.open();
    } catch (error) {
      console.error(error);
      setLoading(false);
      alert("Something went wrong.");
    }
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      <main className="min-h-screen bg-black px-6 py-16 text-white">
        <div className="mx-auto max-w-3xl rounded-3xl bg-zinc-900 p-8 shadow-2xl">
          <h1 className="mb-8 text-center text-5xl font-bold text-yellow-400">Book Costume</h1>
          {!costume ? (
            <div className="text-center">
              <h2 className="text-3xl font-bold text-red-500">Costume Not Found</h2>
              <p className="mt-4 text-gray-400">Please go back and select a costume.</p>
            </div>
          ) : (
            <>
              {costume.image ? (
                <img src={costume.image} alt={costume.name} className="mb-6 h-80 w-full rounded-2xl object-cover" />
              ) : (
                <div className="mb-6 flex h-80 w-full items-center justify-center rounded-2xl bg-zinc-800 text-gray-400">No Image Available</div>
              )}

              <h2 className="text-3xl font-bold">{costume.name}</h2>
              <p className="mt-2 text-gray-400">{costume.category}</p>
              <p className="mt-4 text-3xl font-bold text-green-400">₹{costume.price}</p>

              <div className="mt-8 space-y-4">
                <input type="text" placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl bg-black p-4 text-white outline-none" />
                <input type="text" placeholder="Mobile Number" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} className="w-full rounded-xl bg-black p-4 text-white outline-none" />
                <input type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl bg-black p-4 text-white outline-none" />
                <input type="date" value={form.rentalDate} onChange={(e) => setForm({ ...form, rentalDate: e.target.value })} className="w-full rounded-xl bg-black p-4 text-white outline-none" />
                <input type="date" value={form.returnDate} onChange={(e) => setForm({ ...form, returnDate: e.target.value })} className="w-full rounded-xl bg-black p-4 text-white outline-none" />
                <textarea placeholder="Special Request" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="h-32 w-full rounded-xl bg-black p-4 text-white outline-none" />

                <button type="button" onClick={payNow} disabled={loading} className="w-full rounded-xl bg-yellow-500 py-4 text-xl font-bold text-black transition hover:bg-yellow-400 disabled:cursor-not-allowed disabled:opacity-60">
                  {loading ? "Processing Payment..." : `Pay ₹${costume.price} & Book Now`}
                </button>
              </div>
            </>
          )}
        </div>
      </main>
    </>
  );
}
