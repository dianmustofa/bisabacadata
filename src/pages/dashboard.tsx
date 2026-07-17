import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { auth } from "../lib/firebase";

type TabType = "ringkasan" | "modul" | "rekaman" | "sertifikat";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>("ringkasan");

  // ROUTE GUARD: Memeriksa eksistensi login DAN status aktivasi email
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

  const handleDownloadCertificate = () => {
    // Logika pemicu unduhan file template sertifikat mock
    alert("Mengunduh Sertifikat Kursus Anda...");
    // Di produksi, Anda bisa mengganti ini dengan window.open('/path-to-pdf.pdf') atau fungsi generate canvas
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
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm mb-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt="Foto Profil"
                className="h-16 w-16 rounded-full border border-slate-200 shadow-sm object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-600">
                {user?.displayName?.charAt(0).toUpperCase() ||
                  user?.email?.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="text-center sm:text-left flex-1">
              <h1 className="text-2xl font-bold text-slate-900">
                Halo, {user?.displayName || "Pengguna"}!
              </h1>
              <p className="text-sm text-slate-500 mt-0.5">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Menu Navigasi Tab */}
        <div className="border-b border-slate-200 mb-6">
          <nav
            className="-mb-px flex space-x-6 overflow-x-auto"
            aria-label="Tabs"
          >
            <button
              onClick={() => setActiveTab("ringkasan")}
              className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm transition-all ${
                activeTab === "ringkasan"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
              }`}
            >
              Ringkasan Akun
            </button>
            <button
              onClick={() => setActiveTab("modul")}
              className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm transition-all ${
                activeTab === "modul"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
              }`}
            >
              Modul Pembelajaran
            </button>
            <button
              onClick={() => setActiveTab("rekaman")}
              className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm transition-all ${
                activeTab === "rekaman"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
              }`}
            >
              Rekaman Video
            </button>
            <button
              onClick={() => setActiveTab("sertifikat")}
              className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm transition-all ${
                activeTab === "sertifikat"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
              }`}
            >
              Kelulusan & Sertifikat
            </button>
          </nav>
        </div>

        {/* Area Konten Tab */}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm minimum-h-[300px]">
          {/* TAB 1: RINGKASAN AKUN */}
          {activeTab === "ringkasan" && (
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">
                Informasi Sesi Aktif
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-xl border border-slate-200 p-6 bg-slate-50/50">
                  <h3 className="text-sm font-medium text-slate-500">
                    UID Pengguna
                  </h3>
                  <p className="mt-2 text-xs font-mono text-slate-700 bg-white p-2 rounded border border-slate-100 break-all">
                    {user?.uid}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 p-6 bg-slate-50/50">
                  <h3 className="text-sm font-medium text-slate-500">
                    Status Sesi
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-green-600">
                    ✓ Terverifikasi Efektif
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 p-6 bg-slate-50/50">
                  <h3 className="text-sm font-medium text-slate-500">
                    Terakhir Login
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-slate-800">
                    {user?.metadata.lastSignInTime
                      ? new Date(user.metadata.lastSignInTime).toLocaleString(
                          "id-ID"
                        )
                      : "-"}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MODUL PEMBELAJARAN */}
          {activeTab === "modul" && (
            <div>
              <div className="mb-4">
                <h2 className="text-xl font-bold text-slate-900">
                  Daftar Modul Kursus
                </h2>
                <p className="text-sm text-slate-500">
                  Akses dokumen materi dan bacaan eksklusif Anda di sini.
                </p>
              </div>
              <div className="space-y-4">
                {[
                  {
                    title: "Modul 1: Pengenalan Dasar Analisis Data",
                    desc: "Format PDF • 14 Halaman",
                    status: "Selesai dibaca",
                  },
                  {
                    title: "Modul 2: Manipulasi Data Menggunakan Library Utama",
                    desc: "Format PDF • 25 Halaman",
                    status: "Selesai dibaca",
                  },
                  {
                    title: "Modul 3: Implementasi Studi Kasus Riil",
                    desc: "Format PDF • 40 Halaman",
                    status: "Sedang dipelajari",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 rounded-xl border border-slate-200 hover:bg-slate-50 transition gap-4"
                  >
                    <div>
                      <h4 className="font-semibold text-slate-900">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                          item.status === "Selesai dibaca"
                            ? "bg-green-50 text-green-700 ring-1 ring-green-600/20"
                            : "bg-amber-50 text-amber-700 ring-1 ring-amber-600/20"
                        }`}
                      >
                        {item.status}
                      </span>
                      <button className="text-sm font-semibold text-blue-600 hover:text-blue-500 whitespace-nowrap">
                        Buka Materi →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: REKAMAN VIDEO */}
          {activeTab === "rekaman" && (
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-bold text-slate-900">
                  Rekaman Sesi Kelas Online
                </h2>
                <p className="text-sm text-slate-500">
                  Tonton ulang rekaman webinar interaktif kapan saja untuk
                  penguatan materi.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Sesi Rekaman 01 - Dasar Pemrograman",
                    duration: "1 Jam 45 Menit",
                    date: "12 Juni 2026",
                  },
                  {
                    title: "Sesi Rekaman 02 - Pembersihan Data Lanjutan",
                    duration: "2 Jam 10 Menit",
                    date: "15 Juni 2026",
                  },
                ].map((video, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-slate-200 overflow-hidden shadow-sm group"
                  >
                    <div className="aspect-video bg-slate-900 flex items-center justify-center relative">
                      <div className="h-14 w-14 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20 group-hover:scale-110 transition cursor-pointer">
                        <svg
                          className="h-6 w-6 text-white ml-0.5"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <span className="absolute bottom-3 right-3 text-xs bg-slate-900/80 text-white px-2 py-1 rounded font-mono">
                        {video.duration}
                      </span>
                    </div>
                    <div className="p-4 bg-white">
                      <h4 className="font-bold text-slate-900">
                        {video.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1">
                        Diupload pada: {video.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: KELULUSAN & SERTIFIKAT */}
          {activeTab === "sertifikat" && (
            <div className="text-center max-w-2xl mx-auto py-4">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 text-amber-500 border border-amber-200 mb-4 animate-bounce">
                <svg
                  className="h-8 w-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                  />
                </svg>
              </div>

              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Terima Kasih Sudah Mengikuti Course!
              </h2>
              <p className="mt-3 text-slate-600 text-sm leading-relaxed">
                Apresiasi setinggi-tingginya atas komitmen, kerja keras, dan
                dedikasi yang Anda tunjukkan selama program pelatihan di{" "}
                <span className="font-semibold text-blue-600">bisaba</span>
                <span className="font-semibold text-amber-500">
                  cadata
                </span>{" "}
                selesai dilaksanakan. Anda kini resmi dinyatakan lulus!
              </p>

              {/* Template Pratinjau Sertifikat */}
              <div className="mt-8 border border-slate-200 bg-slate-50 rounded-2xl p-6 shadow-inner relative overflow-hidden">
                <div className="absolute inset-0 border-8 border-double border-amber-700/10 rounded-2xl pointer-events-none"></div>
                <div className="border border-amber-600/20 bg-white p-6 rounded-xl text-center shadow-sm">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-amber-600 block mb-2">
                    Sertifikat Kelulusan Resmi
                  </span>
                  <div className="text-xl font-serif font-bold text-slate-800 tracking-wide">
                    CERTIFICATE OF COMPLETION
                  </div>
                  <div className="text-xs text-slate-400 mt-1 italic">
                    Diberikan dengan hormat kepada:
                  </div>
                  <div className="text-lg font-bold text-slate-900 border-b border-slate-200 pb-1 max-w-xs mx-auto my-3 font-serif">
                    {user?.displayName || "Nama Peserta Terdaftar"}
                  </div>
                  <p className="text-[11px] text-slate-500 max-w-sm mx-auto">
                    Atas keberhasilan menyelesaikan seluruh kurikulum pelatihan
                    intensif analisis data dengan hasil penilaian akhir yang
                    sangat memuaskan.
                  </p>
                </div>
              </div>

              {/* Tombol Unduh */}
              <div className="mt-6">
                <button
                  onClick={handleDownloadCertificate}
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-blue-500 transition active:scale-95"
                >
                  <svg
                    className="h-4 w-4"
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
                  Unduh Sertifikat Digital (PDF)
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
