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
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F4F6F5] px-4 py-12">
      <div className="w-full max-w-md border border-neutral-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex items-center justify-between border-b border-neutral-100 pb-5">
          <Image
            src="/images/natural-salt-logo.png"
            alt="Natural Salt"
            width={105}
            height={61}
            priority
            className="h-10 w-auto object-contain"
          />
          <span className="inline-flex items-center gap-1.5 bg-[#0B4F30] px-2.5 py-1 text-xs font-bold tracking-wider text-white uppercase">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>CMS</span>
          </span>
        </div>

        <h1 className="text-xl font-bold text-[#1F2937]">
          Content Management Login
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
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
              className="mb-1.5 block text-xs font-semibold tracking-wider text-neutral-700 uppercase"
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
              placeholder="admin@saltnatural.com"
              className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-[#0B4F30] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="cms-password"
              className="mb-1.5 block text-xs font-semibold tracking-wider text-neutral-700 uppercase"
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
              className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-[#0B4F30] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0B4F30] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#083D25] disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In to CMS"}
          </button>
        </form>

        <div className="mt-6 border-t border-neutral-100 pt-4 text-xs text-neutral-500">
          <p>
            Default initial login: <code className="font-mono text-neutral-700">admin@saltnatural.com</code> /{" "}
            <code className="font-mono text-neutral-700">NaturalSalt@2026</code> (change in{" "}
            <strong>My Profile &amp; Security</strong> after signing in).
          </p>
          <p className="mt-2">
            <Link href="/" className="font-semibold text-[#0B4F30] hover:underline">
              &larr; Back to Natural Salt Website
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
