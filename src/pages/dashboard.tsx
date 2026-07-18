import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import {
  onAuthStateChanged,
  signOut,
  updatePassword,
  User,
} from "firebase/auth";
import { auth } from "../lib/firebase";

// Tambahkan "pengaturan" ke dalam tipe tab
type TabType = "ringkasan" | "modul" | "rekaman" | "sertifikat" | "pengaturan";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>("ringkasan");

  // State untuk Fitur Change Password
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState({
    text: "",
    isError: false,
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        router.push("/login");
      } else {
        await currentUser.reload();
        if (!currentUser.emailVerified) {
          alert(
            "Akun Anda belum aktif. Silakan verifikasi email Anda terlebih dahulu."
          );
          await signOut(auth);
          router.push("/login");
        } else {
          setUser(currentUser);
        }
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/login");
    } catch (error) {
      console.error("Gagal keluar akun:", error);
    }
  };

  // Fungsi Eksekusi Ganti Password
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordMessage({ text: "", isError: false });

    // Validasi input awal
    if (newPassword.length < 6) {
      setPasswordMessage({
        text: "Password baru minimal harus 6 karakter.",
        isError: true,
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordMessage({
        text: "Konfirmasi password tidak cocok.",
        isError: true,
      });
      return;
    }

    if (!auth.currentUser) return;

    setPasswordLoading(true);
    try {
      await updatePassword(auth.currentUser, newPassword);
      setPasswordMessage({
        text: "✓ Password Anda berhasil diperbarui!",
        isError: false,
      });
      setNewPassword("");
      setConfirmPassword("");
    } catch (error: any) {
      console.error(error);
      if (error.code === "auth/requires-recent-login") {
        setPasswordMessage({
          text: "Keamanan ketat: Sesi login Anda sudah terlalu lama. Silakan Keluar Akun terlebih dahulu lalu masuk kembali untuk mengubah password.",
          isError: true,
        });
      } else {
        setPasswordMessage({
          text: "Gagal memperbarui password. Silakan coba lagi nanti.",
          isError: true,
        });
      }
    } finally {
      setPasswordLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent mx-auto"></div>
          <p className="mt-4 text-sm text-slate-600 font-medium">
            Memverifikasi keamanan akun...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Konten Utama */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Banner Profil */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt="Profil"
                className="h-16 w-16 rounded-full object-cover border"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-600">
                {user?.email?.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="text-center sm:text-left">
              <h1 className="text-2xl font-bold text-slate-900">
                Halo, {user?.displayName || "Pengguna"}!
              </h1>
              <p className="text-sm text-slate-500">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-xl border px-4 py-2 text-sm font-semibold text-red-600 bg-white hover:bg-red-50 transition shadow-sm"
          >
            Keluar Akun
          </button>
        </div>

        {/* Menu Navigasi Tab */}
        <div className="border-b border-slate-200 mb-6">
          <nav className="-mb-px flex space-x-6 overflow-x-auto">
            {["ringkasan", "modul", "rekaman", "sertifikat", "pengaturan"].map(
              (tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as TabType)}
                  className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm capitalize transition-all ${
                    activeTab === tab
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-slate-500 hover:text-slate-700"
                  }`}
                >
                  {tab === "sertifikat"
                    ? "Kelulusan & Sertifikat"
                    : tab.replace("-", " ")}
                </button>
              )
            )}
          </nav>
        </div>

        {/* Area Konten Tab */}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm min-h-[300px]">
          {/* TAB: RINGKASAN AKUN */}
          {activeTab === "ringkasan" && (
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">
                Informasi Sesi Aktif
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-xl border p-6 bg-slate-50/50">
                  <h3 className="text-sm font-medium text-slate-500">
                    Status Sesi
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-green-600">
                    ✓ Terverifikasi Efektif
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB: MODUL */}
          {activeTab === "modul" && (
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-900">
                  Modul & Dokumen Belajar
                </h2>
                <p className="text-sm text-slate-500">
                  Silakan unduh materi pemrograman SQL Basic untuk persiapan
                  kelas.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4 hover:bg-slate-50 transition">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <svg
                        className="h-6 w-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-800">
                        Handout SQL Basic.pdf
                      </h3>
                      <p className="text-xs text-slate-400">PDF • 4.2 MB</p>
                    </div>
                  </div>
                  <a
                    href="/documents/handout-sql-basic.pdf" // Ganti dengan path file dokumen Anda di folder public/documents
                    download
                    className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-blue-600 hover:text-white transition"
                  >
                    Unduh
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* TAB: REKAMAN */}
          {activeTab === "rekaman" && (
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-900">
                  Rekaman Kelas / Playback
                </h2>
                <p className="text-sm text-slate-500">
                  Tonton kembali materi pengerjaan live-code kelas SQL Basic.
                </p>
              </div>

              {/* KONDISI LOGIKA: Cek apakah hari ini sudah melewati tanggal kegiatan (19 Juli 2026) */}
              {new Date() >= new Date("2026-07-19T17:00:00") ? (
                <div className="max-w-3xl">
                  <div className="aspect-video w-full rounded-2xl bg-black overflow-hidden shadow-sm border border-slate-200">
                    {/* Ganti src dengan link embed video pembelajaran Anda (YouTube/Vimeo/Drive) */}
                    <iframe
                      className="h-full w-full"
                      src="https://www.youtube.com/embed/Z_bL6pWqOms"
                      title="Rekaman SQL Basic"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-800">
                    Mastering SQL Basic - Full Playback
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Diselenggarakan pada tanggal 19 Juli 2026.
                  </p>
                </div>
              ) : (
                // Tampilan Placeholder sebelum acara/rekaman siap
                <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center bg-slate-50/50">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-500 mx-auto mb-3">
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-800">
                    Belum Ada Rekaman
                  </h3>
                  <p className="mx-auto mt-1 max-w-xs text-xs text-slate-400">
                    Video rekaman kelas SQL Basic akan otomatis ditampilkan di
                    sini setelah sesi live webinar selesai dilaksanakan.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* TAB: SERTIFIKAT */}
          {activeTab === "sertifikat" && (
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-900">
                  Kelulusan & Sertifikat Digital
                </h2>
                <p className="text-sm text-slate-500">
                  Apresiasi resmi kelulusan bootcamp singkat kelas SQL.
                </p>
              </div>

              {/* KONDISI LOGIKA: H+1 Kegiatan (Hanya muncul jika tanggal sudah masuk ke 20 Juli 2026 atau lebih) */}
              {new Date() >= new Date("2026-07-20T00:00:00") ? (
                <div className="max-w-md rounded-xl border border-slate-200 p-6 bg-gradient-to-br from-white to-blue-50/20 shadow-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600 mb-4">
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-base font-bold text-slate-800">
                    Sertifikat Kelulusan Tersedia
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5 mb-4">
                    Kelas: SQL Basic Starter
                  </p>

                  <a
                    href="/documents/sertifikat-sql-basic.pdf" // Ganti dengan path template PDF sertifikat statis / dinamis Anda
                    download
                    className="inline-flex w-full items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition"
                  >
                    <svg
                      className="mr-2 h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                      />
                    </svg>
                    Unduh Sertifikat (PDF)
                  </a>
                </div>
              ) : (
                // Tampilan Terkunci sebelum H+1 (Tanggal 20 Juli)
                <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center bg-slate-50/50">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400 mx-auto mb-3">
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-700">
                    Sertifikat Belum Dirilis
                  </h3>
                  <p className="mx-auto mt-1 max-w-sm text-xs text-slate-400">
                    Sertifikat kelulusan dapat diakses dan diunduh mulai **H+1
                    setelah kegiatan selesai** (Senin, 20 Juli 2026).
                  </p>
                </div>
              )}
            </div>
          )}

          {/* TAB BARU: PENGATURAN (FORM CHANGE PASSWORD) */}
          {activeTab === "pengaturan" && (
            <div className="max-w-md">
              <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-900">
                  Keamanan & Sandi
                </h2>
                <p className="text-sm text-slate-500">
                  Perbarui kata sandi akun Anda secara berkala demi menjaga
                  keamanan data.
                </p>
              </div>

              <form onSubmit={handleChangePassword} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Password Baru
                  </label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Minimal 6 karakter"
                    className="w-full rounded-xl border border-slate-200 p-3 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Konfirmasi Password Baru
                  </label>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Ulangi password baru"
                    className="w-full rounded-xl border border-slate-200 p-3 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {/* Notifikasi Status Error / Sukses */}
                {passwordMessage.text && (
                  <div
                    className={`p-3 rounded-xl text-sm font-medium ${
                      passwordMessage.isError
                        ? "bg-red-50 text-red-600"
                        : "bg-green-50 text-green-700"
                    }`}
                  >
                    {passwordMessage.text}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={passwordLoading}
                  className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition disabled:bg-blue-400"
                >
                  {passwordLoading ? "Memproses..." : "Simpan Password Baru"}
                </button>
              </form>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
