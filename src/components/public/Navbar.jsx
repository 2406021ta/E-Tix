import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">
        <Link to="/" className="font-bold text-purple-600">
          E-Tix Concert 🎟️
        </Link>

        <Link
          to="/login"
          className="px-4 py-2 border rounded-full"
        >
          Login
        </Link>
      </div>
    </header>
  );
}
