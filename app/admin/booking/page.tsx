"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import Script from "next/script";

type RazorpayResponse = {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
};

type RazorpayInstance = {
  open: () => void;
  on: (event: string, callback: () => void) => void;
};

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

type Costume = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
};

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-black px-6 py-12 text-white">
          <p className="text-xl text-gray-400">Loading booking details...</p>
        </main>
      }
    >
      <BookingPageContent />
    </Suspense>
  );
}

function BookingPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const costumeId = searchParams.get("costumeId");

  const [costume, setCostume] = useState<Costume | null>(null);

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    rentalDate: "",
    returnDate: "",
    message: "",
  });

  useEffect(() => {
    if (!costumeId) return;

    let cancelled = false;

    fetch(`/api/costumes/${costumeId}`)
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) {
          setCostume(data);
        }
      })
      .catch((error) => {
        console.error(error);
      });

    return () => {
      cancelled = true;
    };
  }, [costumeId]);

  async function saveBooking(
    paymentId: string,
    orderId: string
  ) {
    const res = await fetch("/api/bookings", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        costumeId: Number(costumeId),

        name: form.name,
        mobile: form.mobile,
        email: form.email,

        rentalDate: form.rentalDate,
        returnDate: form.returnDate,

        message: form.message,

        paymentId,
        orderId,
      }),
    });

    const data = await res.json();

    if (data.success) {
      alert("Booking Successful!");

      router.push("/booking/success");
    } else {
      alert(data.message || "Booking Failed");
    }
  }

  async function makePayment() {
    if (!costume) return;

    if (
      !form.name ||
      !form.mobile ||
      !form.email ||
      !form.rentalDate ||
      !form.returnDate
    ) {
      alert("Please fill all required fields.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "/api/payment/create-order",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            amount: costume.price,
          }),
        }
      );

      const data = await response.json();

      if (!data.success) {
        alert("Unable to create payment.");
        setLoading(false);
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,

        amount: data.order.amount,

        currency: data.order.currency,

        name: "CA Fashion & Academy",

        description: costume.name,

        image: "/logo.png",

        order_id: data.order.id,

handler: async function (response: RazorpayResponse) {
  const verify = await fetch("/api/payment/verify", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(response),
  });

  const result = await verify.json();

  if (!result.success) {
    alert("Payment verification failed.");
    return;
  }

  await saveBooking(
    response.razorpay_payment_id,
    response.razorpay_order_id
  );
},

        prefill: {
          name: form.name,
          email: form.email,
          contact: form.mobile,
        },

        theme: {
          color: "#EAB308",
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.open();

      razorpay.on("payment.failed", function () {
        alert("Payment Failed");
      });
    } catch (error) {
      console.error(error);

      alert("Something went wrong.");
    }

    setLoading(false);
  }
    return (
    <main className="min-h-screen bg-black px-6 py-12 text-white">

      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">

        {/* Left Side - Costume */}

        <div>

          {costume?.image ? (
            <img
              src={costume.image}
              alt={costume.name}
              className="h-[550px] w-full rounded-3xl object-cover"
            />
          ) : (
            <div className="flex h-[550px] items-center justify-center rounded-3xl bg-zinc-900 text-gray-400">
              Loading Costume...
            </div>
          )}

          <h2 className="mt-8 text-4xl font-bold text-yellow-400">
            {costume?.name}
          </h2>

          <p className="mt-3 text-xl text-gray-300">
            {costume?.category}
          </p>

          <p className="mt-6 text-3xl font-bold text-green-400">
            ₹{costume?.price} / Day
          </p>

        </div>

        {/* Right Side - Booking Form */}

        <div className="rounded-3xl bg-zinc-900 p-8 shadow-2xl">

          <h1 className="mb-8 text-4xl font-bold text-yellow-400">
            Book This Costume
          </h1>

          <div className="space-y-5">

            <input
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
              className="w-full rounded-xl bg-black p-4 outline-none"
            />

            <input
              type="text"
              placeholder="Mobile Number"
              value={form.mobile}
              onChange={(e) =>
                setForm({
                  ...form,
                  mobile: e.target.value,
                })
              }
              className="w-full rounded-xl bg-black p-4 outline-none"
            />

            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
              className="w-full rounded-xl bg-black p-4 outline-none"
            />

            <div>

              <label className="mb-2 block font-semibold">
                Rental Date
              </label>

              <input
                type="date"
                value={form.rentalDate}
                onChange={(e) =>
                  setForm({
                    ...form,
                    rentalDate: e.target.value,
                  })
                }
                className="w-full rounded-xl bg-black p-4 outline-none"
              />

            </div>

            <div>

              <label className="mb-2 block font-semibold">
                Return Date
              </label>

              <input
                type="date"
                value={form.returnDate}
                onChange={(e) =>
                  setForm({
                    ...form,
                    returnDate: e.target.value,
                  })
                }
                className="w-full rounded-xl bg-black p-4 outline-none"
              />

            </div>

            <textarea
              placeholder="Message (Optional)"
              value={form.message}
              onChange={(e) =>
                setForm({
                  ...form,
                  message: e.target.value,
                })
              }
              className="h-36 w-full rounded-xl bg-black p-4 outline-none"
            />

            <button
              type="button"
              onClick={makePayment}
              disabled={loading}
              className="w-full rounded-xl bg-yellow-500 py-4 text-xl font-bold text-black transition hover:bg-yellow-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Processing Payment..."
                : `Pay ₹${costume?.price ?? 0} & Book`}
            </button>

          </div>

        </div>

      </div>
            <Script src="https://checkout.razorpay.com/v1/checkout.js" />

    </main>
  );
}