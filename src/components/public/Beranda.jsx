import { useState } from "react";

/* ================= DATA ================= */

const DATA_KONSER = {
  Jakarta: [
    { title: "BLACKPINK WORLD TOUR", artist: "BLACKPINK", genre: "K-Pop" },
    { title: "Coldplay Asia Tour", artist: "Coldplay", genre: "Pop" },
    { title: "SEVENTEEN Follow Tour", artist: "SEVENTEEN", genre: "K-Pop" },
  ],
  Bandung: [
    { title: "Tulus Live Concert", artist: "Tulus", genre: "Pop" },
    { title: "Sheila On 7 Live", artist: "Sheila On 7", genre: "Pop" },
  ],
  Surabaya: [
    { title: "NOAH Special Concert", artist: "NOAH", genre: "Pop Rock" },
    { title: "Pamungkas Live", artist: "Pamungkas", genre: "Pop" },
  ],
};

const IKLAN_KONSER = [
  "Taylor Swift World Tour",
  "BTS Global Concert",
  "EDM Tomorrowland",
];

/* ================= COMPONENT ================= */

export default function Beranda() {
  const [lokasi, setLokasi] = useState("ALL");
  const [search, setSearch] = useState("");

  const semuaKonser = Object.entries(DATA_KONSER).flatMap(
    ([city, konser]) => konser.map((k) => ({ ...k, city }))
  );

  const konserFiltered = semuaKonser.filter((k) => {
    const matchSearch =
      k.title.toLowerCase().includes(search.toLowerCase()) ||
      k.artist.toLowerCase().includes(search.toLowerCase());

    const matchCity = lokasi === "ALL" || k.city === lokasi;
    return matchSearch && matchCity;
  });

  return (
    <div className="min-h-screen bg-gray-100">

      {/* ================= HERO ================= */}
      <section className="px-6 pt-10 pb-8 bg-gradient-to-br from-purple-600 to-pink-500 text-white">
        <h1 className="text-4xl md:text-5xl font-bold">
          Yuk Cari Konser Favoritmu 🎶
        </h1>
        <p className="mt-3 text-white/90 max-w-xl">
          Temukan konser terbaik di berbagai kota, dari artis lokal hingga
          internasional.
        </p>
      </section>

      {/* ================= FILTER ================= */}
      <section className="bg-white px-6 py-4 shadow flex flex-col md:flex-row gap-4">
        <select
          value={lokasi}
          onChange={(e) => setLokasi(e.target.value)}
          className="px-4 py-2 border rounded-lg text-sm"
        >
          <option value="ALL">Semua Lokasi</option>
          {Object.keys(DATA_KONSER).map((city) => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari konser atau artis"
          className="flex-1 px-5 py-3 rounded-lg border"
        />
      </section>

      {/* ================= BANNER IKLAN ================= */}
      <section className="px-6 mt-8">
        <h2 className="text-lg font-semibold mb-3">
          🔥 Konser Populer Mendatang
        </h2>

        <div className="flex gap-4 overflow-x-auto pb-2">
          {IKLAN_KONSER.map((item, i) => (
            <div
              key={i}
              className="min-w-[260px] bg-gradient-to-r
                         from-purple-600 to-pink-500
                         text-white p-6 rounded-xl shadow"
            >
              <h3 className="font-bold text-lg">{item}</h3>
              <p className="text-sm opacity-90 mt-2">
                Segera Hadir • Internasional
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= LIST KONSER ================= */}
      <section className="px-6 mt-10 pb-14">
        <h2 className="text-xl font-semibold mb-4">
          Daftar Konser
        </h2>

        {konserFiltered.length === 0 ? (
          <p className="text-gray-500">Konser tidak ditemukan</p>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {konserFiltered.map((k, i) => (
              <div
                key={i}
                className="bg-white rounded-xl shadow
                           hover:shadow-lg transition"
              >
                <div className="h-36 bg-gray-200 rounded-t-xl" />

                <div className="p-5">
                  <h3 className="font-semibold text-lg">{k.title}</h3>
                  <p className="text-sm text-gray-500">{k.artist}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {k.city} • {k.genre}
                  </p>

                  <button
                    className="mt-4 w-full py-2 rounded-lg
                               bg-purple-600 text-white
                               hover:bg-purple-700 transition"
                  >
                    Lihat Detail
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}
