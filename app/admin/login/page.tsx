"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginAdmin } from "@/app/actions";
import Reveal from "@/components/Reveal";
import { KaabaIcon } from "@/components/Icons";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await loginAdmin(password);
      if (res.success) {
        router.push("/admin/dashboard");
        router.refresh();
      } else {
        setError(res.error || "Invalid password");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className="flex min-h-screen items-center justify-center px-4 py-12"
      style={{
        background: "linear-gradient(150deg, #0A0F1C 0%, #111D35 50%, #1F2A86 100%)",
      }}
    >
      <div className="grid-lines absolute inset-0 opacity-20 pointer-events-none" />
      <div
        className="pointer-events-none absolute h-96 w-96 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(55,164,217,0.15), transparent 70%)",
          filter: "blur(80px)",
          top: "10%",
          left: "10%",
        }}
      />
      <div
        className="pointer-events-none absolute h-96 w-96 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(31,42,134,0.3), transparent 70%)",
          filter: "blur(80px)",
          bottom: "10%",
          right: "10%",
        }}
      />

      <div className="relative z-10 w-full max-w-md">
        <Reveal>
          <div className="glass-dark border border-white/10 rounded-xl2 p-8 shadow-2xl backdrop-blur-md">
            <div className="mb-8 text-center">
              <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl text-white" style={{ background: "linear-gradient(135deg, #37A4D9, #1F2A86)" }}>
                <KaabaIcon className="h-8 w-8" />
              </div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-white">Buraq e Taiba</h1>
              <p className="mt-1.5 text-sm text-white/60">Admin Portal Authentication</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="pass" className="mb-2 block font-display text-xs font-semibold uppercase tracking-wider text-white/70">
                  Admin Password
                </label>
                <input
                  id="pass"
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-sm2 border-[1.5px] border-white/15 bg-white/[0.06] px-4 py-3.5 font-body text-[0.96rem] text-white placeholder-white/30 outline-none transition focus:border-sky-400 focus:bg-white/[0.10]"
                />
              </div>

              {error && (
                <div className="rounded-sm2 border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400 text-center">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="relative flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm2 bg-gradient-to-r from-sky-500 to-primary-600 px-5 py-3.5 font-display text-[0.92rem] font-bold text-white shadow-md transition-all duration-300 hover:brightness-110 active:scale-[0.98] disabled:opacity-50"
              >
                {loading ? "Verifying..." : "Login to Dashboard"}
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
