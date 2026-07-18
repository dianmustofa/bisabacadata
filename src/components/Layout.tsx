import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut, User } from "firebase/auth";

export default function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setIsDropdownOpen(false);
      router.push("/");
    } catch (error) {
      console.error("Gagal logout:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 relative">
      {/* Navbar Bersih & Dinamis */}
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-blue-600"
          >
            bisaba<span className="text-amber-500">cadata</span>
          </Link>

          <div className="flex items-center gap-4">
            {loading ? (
              <div className="h-9 w-24 animate-pulse rounded-full bg-slate-200" />
            ) : user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-slate-50 transition focus:outline-none"
                >
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || "Avatar"}
                      className="h-9 w-9 rounded-full border border-slate-200 object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600">
                      {user.displayName?.charAt(0).toUpperCase() ||
                        user.email?.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <span className="hidden text-sm font-medium text-slate-700 sm:block max-w-[120px] truncate">
                    {user.displayName || "Siswa"}
                  </span>
                  <svg
                    className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                      isDropdownOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 origin-top-right rounded-2xl border border-slate-200 bg-white p-2 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                    <div className="px-3 py-2 border-b border-slate-100 mb-1">
                      <p className="text-[11px] text-slate-400">
                        Email Terdaftar
                      </p>
                      <p className="text-xs font-semibold text-slate-800 truncate">
                        {user.email}
                      </p>
                    </div>
                    <Link
                      href="/dashboard"
                      onClick={() => setIsDropdownOpen(false)}
                      className="flex w-full items-center rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 font-medium transition"
                    >
                      Dashboard Kursus
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center rounded-xl px-3 py-2 text-sm text-red-600 hover:bg-red-50 font-medium transition"
                    >
                      Keluar
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* <Link
                  href="/login"
                  className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
                >
                  Masuk
                </Link> */}
                <Link
                  href="/login"
                  className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 shadow-sm"
                >
                  Mulai Belajar
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Konten Halaman */}
      <main>{children}</main>

      {/* FLOAT WHATSAPP BUTTON */}
      <a
        href="https://wa.me/6288294445551" // GANTI DENGAN NOMOR WA ANDA
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[9999] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 hover:bg-[#20bd5a]"
      >
        {/* Paste SVG Ikon WhatsApp di sini */}
        <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397 0 11.945 0c3.171.001 6.152 1.234 8.394 3.477 2.242 2.242 3.472 5.224 3.47 8.397-.006 6.548-5.344 11.89-11.894 11.89a11.815 11.815 0 01-5.726-1.48L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.743 1.451 5.405 0 9.801-4.341 9.805-9.677.002-2.585-1.002-5.016-2.829-6.843A9.637 9.637 0 0011.942 1.35c-5.407 0-9.804 4.342-9.808 9.68-.001 1.714.453 3.39 1.313 4.873l-.998 3.642 3.733-.977zm11.372-5.413c-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.148-.669.149-.198.297-.766.966-.941 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.15-.173.199-.297.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.915-2.206-.242-.58-.487-.501-.669-.51-.173-.009-.371-.01-.57-.01-.198 0-.52.074-.792.372-.271.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.414-.074-.124-.272-.198-.57-.347z" />
        </svg>
      </a>
    </div>
  );
}
