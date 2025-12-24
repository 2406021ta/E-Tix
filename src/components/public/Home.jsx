import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">

      {/* HEADER */}
      <header className="flex justify-between items-center px-10 py-6">
        <h1 className="text-xl font-bold text-purple-700">E-Tix Concert</h1>

        <button
          onClick={() => navigate("/login")}
          className="px-6 py-2 border border-purple-600 text-purple-600
                     rounded-full hover:bg-purple-600 hover:text-white transition"
        >
          Login
        </button>
      </header>

      {/* HERO */}
      <main className="flex flex-col items-center justify-center text-center px-6 mt-20">
        <h2 className="text-5xl font-bold text-gray-900">
          Beli Tiket Konser
        </h2>

        <p className="mt-4 text-lg text-gray-600 max-w-xl">
          Platform pembelian tiket konser modern, mudah, dan terpercaya.
        </p>

        <button
          onClick={() => navigate("/beranda")}
          className="mt-10 px-12 py-4 bg-purple-600 text-white
                     rounded-full text-lg font-semibold
                     hover:bg-purple-700 transition shadow-lg"
        >
          Jelajahi Event
        </button>
      </main>
    </div>
  );
}
