"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/cms/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Invalid credentials.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#EDEDED] px-4 py-12">
      <div className="w-full max-w-md border border-neutral-200 border-t-4 border-t-[#EF5B3F] bg-white p-8 shadow-sm">
        <div className="mb-6 flex flex-col items-center border-b border-neutral-100 pb-5 text-center">
          <Image
            src="/images/natural-salt-logo.png"
            alt="Natural Salt"
            width={105}
            height={61}
            priority
            className="h-12 w-auto object-contain"
          />
          <span className="mt-3 inline-flex items-center gap-1.5 bg-[#141414] px-3 py-1 text-[11px] font-bold tracking-widest text-white uppercase">
            <Lock className="h-3 w-3 text-[#EF5B3F]" aria-hidden="true" />
            <span>CMS Portal</span>
          </span>
        </div>

        <h1 className="text-center font-serif text-2xl font-bold text-[#2B2B2B]">
          Content Management Login
        </h1>
        <p className="mt-1 text-center text-sm text-[#777777]">
          Sign in to manage Natural Salt pages, products, media, and settings.
        </p>

        {error && (
          <div
            role="alert"
            className="mt-4 border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="cms-email"
              className="mb-1.5 block text-xs font-semibold tracking-wider text-[#2B2B2B] uppercase"
            >
              Email Address
            </label>
            <input
              id="cms-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#2B2B2B] focus:border-[#EF5B3F] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="cms-password"
              className="mb-1.5 block text-xs font-semibold tracking-wider text-[#2B2B2B] uppercase"
            >
              Password
            </label>
            <input
              id="cms-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#2B2B2B] focus:border-[#EF5B3F] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#EF5B3F] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B5653A] disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In to CMS"}
          </button>
        </form>

        <div className="mt-6 border-t border-neutral-100 pt-4 text-center text-xs text-[#777777]">
          <Link href="/" className="font-semibold text-[#EF5B3F] hover:text-[#B5653A] hover:underline">
            &larr; Back to Natural Salt Website
          </Link>
        </div>
      </div>
    </div>
  );
}
