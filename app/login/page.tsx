"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  async function login() {
    if (!username || !password) {
      alert("Please enter username and password.");
      return;
    }

    setLoading(true);

    const result = await signIn("credentials", {
      username,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      alert("Invalid username or password.");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-black px-6">

      <div className="w-full max-w-md rounded-3xl bg-zinc-900 p-10 shadow-2xl">

        <div className="mb-8 text-center">

          <h1 className="text-5xl font-bold text-yellow-400">
            Admin Login
          </h1>

          <p className="mt-3 text-gray-400">
            CA Fashion & Academy
          </p>

        </div>

        <div className="space-y-5">

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-xl bg-black p-4 text-white outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl bg-black p-4 text-white outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <button
            onClick={login}
            disabled={loading}
            className="w-full rounded-xl bg-yellow-500 py-4 text-xl font-bold text-black transition hover:bg-yellow-400 disabled:opacity-50"
          >
            {loading ? "Signing In..." : "Login"}
          </button>

        </div>

      </div>

    </main>
  );
}