import Link from "next/link";

const agendas = [
  {
    id: 1,
    title: "Masterclass Pengolahan Data dengan Excel",
    desc: "Bukan sekadar SUM dan AVERAGE. Pelajari teknik Pivot Table, VLOOKUP/XLOOKUP tingkat lanjut, hingga otomasi data bisnis.",
    date: "Segera Hadir", // Mengganti tanggal spesifik
    time: "Batch Agustus",
    instructor: "Ahli Profesional Praktisi Data", // Mengganti nama instansi/mentor
    tag: "Coming Soon",
    tagColor: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    icon: "📊",
  },
  {
    id: 2,
    title: "Python Data Science Fundamental",
    desc: "Langkah awal coding tanpa pusing. Pelajari library utama seperti Pandas dan NumPy untuk membersihkan jutaan baris data mentah.",
    date: "Segera Hadir",
    time: "Batch Agustus",
    instructor: "Ahli Profesional Senior Analyst",
    tag: "Coming Soon",
    tagColor: "bg-blue-50 text-blue-700 ring-blue-600/20",
    icon: "🐍",
  },
  {
    id: 3,
    title: "Pembuatan Dashboard Bisnis Interaktif",
    desc: "Ubah angka membosankan jadi visual yang bercerita. Praktek membuat executive dashboard menggunakan Tableau / Looker Studio.",
    date: "Segera Hadir",
    time: "Batch September",
    instructor: "Ahli Profesional BI Expert",
    tag: "Coming Soon",
    tagColor: "bg-purple-50 text-purple-700 ring-purple-600/20",
    icon: "📈",
  },
];

export default function Home() {
  return (
    <div className="space-y-16 pb-24 md:space-y-28">
      {/* 1. Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pt-12 text-center sm:px-6 lg:pt-24">
        <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
          🚀 Belajar Data Tanpa Background IT
        </span>
        <h1 className="mx-auto mt-6 max-w-4xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
          Jangan Cuma Lihat Angka, <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-blue-600 to-amber-500 bg-clip-text text-transparent">
            Bisa Baca Data
          </span>{" "}
          Sekarang.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base text-slate-600 md:text-lg">
          Ubah tumpukan data mentah menjadi keputusan bisnis strategis.
          Kurikulum berbasis industri, langsung praktik dengan case-study nyata.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
          <a
            href="#agenda"
            className="w-full rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-blue-500 sm:w-auto transition"
          >
            Lihat Agenda Belajar
          </a>
          <a
            href="#event-utama"
            className="w-full text-sm font-semibold leading-6 text-slate-900 sm:w-auto py-2 hover:text-blue-600 transition"
          >
            Kelas Terdekat Minggu Ini <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* 2. Event Utama (SQL Basic - Berbayar & Promo) */}
      <section id="event-utama" className="mx-auto max-w-4xl px-4 scroll-mt-24">
        <div className="relative overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-b from-blue-50/70 to-white p-6 shadow-sm sm:p-10 md:p-12 text-center">
          {/* Latar Belakang Dekoratif Ringan */}
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-200/20 blur-2xl"></div>
          <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-blue-200/20 blur-2xl"></div>

          <span className="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800 animate-pulse">
            🔴 Live Event Terdekat
          </span>
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Belajar SQL Basic dari Nol
          </h2>
          <p className="mt-3 text-slate-600 max-w-md mx-auto text-sm sm:text-base">
            Kelas interaktif intensif untuk menguasai pondasi database sebelum
            masuk ke dunia analitik data terapan.
          </p>

          {/* Metadata Kegiatan Teratur secara Responsif */}
          <div className="mt-6 flex flex-col justify-center gap-3 text-xs sm:flex-row sm:text-sm text-slate-700">
            <div className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 shadow-sm border border-slate-100">
              <span>📅</span> <strong>Minggu, 19 Juli 2026</strong>
            </div>
            <div className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 shadow-sm border border-slate-100">
              <span>🕒</span> <strong>15:00 WIB</strong>
            </div>
            <div className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 shadow-sm border border-slate-100">
              <span>📍</span> <strong>Live via Zoom</strong>
            </div>
          </div>

          {/* Sektor Harga Corets & Highlight */}
          <div className="mt-8 flex flex-col items-center justify-center gap-1">
            <span className="text-xs font-medium text-slate-400 line-through">
              Investasi Normal: Rp 99.000
            </span>
            <div className="flex items-center gap-2">
              <span className="rounded bg-red-100 px-1.5 py-0.5 text-xs font-bold text-red-700">
                -50%
              </span>
              <span className="text-3xl font-extrabold tracking-tight text-blue-600 sm:text-4xl">
                Rp 49.000
              </span>
            </div>
          </div>

          <div className="mt-6">
            <a
              href="https://wa.me/6288294445551" // GANTI DENGAN NOMOR WA ANDA
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full sm:w-auto"
            >
              <button className="w-full rounded-full bg-slate-900 px-8 py-3.5 text-sm font-bold text-white shadow-md hover:bg-slate-800 transition">
                Daftar & Amankan Slot Kelas
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* 3. Agenda Akan Datang Section */}
      <section id="agenda" className="mx-auto max-w-7xl px-4 scroll-mt-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-base font-semibold leading-7 text-blue-600 uppercase tracking-wider">
            Timeline Belajar
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Agenda Kelas Mendatang
          </p>
          <p className="mt-3 text-sm sm:text-base text-slate-500">
            Pilih topik yang sesuai dengan kebutuhan karirmu saat ini. Semua
            dirancang praktis dari fundamental dasar.
          </p>
        </div>

        {/* Grid Card Responsif (1 Kolom di HP, 3 Kolom di Desktop) */}
        <div className="mx-auto mt-12 grid max-w-md grid-cols-1 gap-8 sm:max-w-xl lg:max-w-none lg:grid-cols-3">
          {agendas.map((agenda) => (
            <div
              key={agenda.id}
              className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-blue-200"
            >
              <div>
                {/* Header Card: Ikon & Tag */}
                <div className="flex items-center justify-between">
                  <span className="text-3xl p-2 rounded-xl bg-slate-50 border border-slate-100 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors">
                    {agenda.icon}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${agenda.tagColor}`}
                  >
                    {agenda.tag}
                  </span>
                </div>

                {/* Judul & Deskripsi */}
                <h3 className="mt-5 text-xl font-bold text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">
                  {agenda.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">
                  {agenda.desc}
                </p>
              </div>

              {/* Detail Waktu & Footer */}
              <div className="mt-8 border-t border-slate-100 pt-4">
                <div className="space-y-2 text-xs text-slate-600 mb-4">
                  <div className="flex items-center gap-2">
                    <span>📅</span>{" "}
                    <span>
                      {agenda.date} ({agenda.time})
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>👤</span>{" "}
                    <span>
                      Mentor: <strong>{agenda.instructor}</strong>
                    </span>
                  </div>
                </div>
                <button className="w-full rounded-xl bg-slate-50 border border-slate-200 py-2.5 text-xs font-semibold text-slate-700 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
                  Ingatkan Saya Saat Rilis
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
