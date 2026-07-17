import React, { useState } from "react";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import { sendPasswordResetEmail } from "firebase/auth";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSent, setIsSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setError("");
      setLoading(true);
      await sendPasswordResetEmail(auth, email);
      setIsSent(true);
    } catch (err: any) {
      if (err.code === "auth/user-not-found") {
        setError("Alamat email tidak terdaftar di database kami.");
      } else {
        setError(err.message || "Gagal mengirimkan email pemulihan.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[85vh] flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto w-full sm:max-w-md">
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-slate-900">
          Pulihkan Password
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Kami akan mengirimkan link perubahan sandi aman ke email Anda.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto w-full sm:max-w-md">
        <div className="bg-white px-6 py-8 shadow-sm border border-slate-200 rounded-2xl sm:px-10">
          {error && (
            <div className="mb-4 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-800 border border-red-100">
              {error}
            </div>
          )}

          {!isSent ? (
            <form className="space-y-5" onSubmit={handleResetPassword}>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-700"
                >
                  Alamat Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  disabled={loading}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 block w-full rounded-xl border border-slate-300 px-3 py-2 placeholder-slate-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm disabled:bg-slate-50"
                  placeholder="nama@email.com"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full justify-center rounded-full bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition disabled:bg-blue-400"
              >
                {loading ? "Mengirim..." : "Kirim Link Pemulihan"}
              </button>
            </form>
          ) : (
            <div className="text-center py-4">
              <span className="text-4xl">📩</span>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                Email Terkirim!
              </h3>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                Silakan periksa kotak masuk atau folder spam email{" "}
                <strong>{email}</strong> Anda untuk mengatur ulang sandi.
              </p>
            </div>
          )}

          <div className="mt-6 border-t border-slate-200 pt-6 flex justify-between text-sm font-medium">
            <Link
              href="/login"
              className="text-blue-600 hover:text-blue-500 transition"
            >
              ← Kembali ke Login
            </Link>
            <Link
              href="/"
              className="text-slate-500 hover:text-slate-800 transition"
            >
              Beranda
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
