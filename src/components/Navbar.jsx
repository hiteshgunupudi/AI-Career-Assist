import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-blue-500"
        >
          AI Career Assist
        </Link>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-8 text-slate-300">
          <li>
            <a href="#home" className="hover:text-blue-400 transition">
              Home
            </a>
          </li>

          <li>
            <a href="#features" className="hover:text-blue-400 transition">
              Features
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-blue-400 transition">
              About
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-blue-400 transition">
              Contact
            </a>
          </li>
        </ul>

        {/* Buttons */}
        <div className="flex items-center gap-3">

          <Link to="/login">
            <button className="rounded-lg border border-blue-500 px-5 py-2 text-blue-400 transition hover:bg-blue-500 hover:text-white">
              Login
            </button>
          </Link>

          <Link to="/register">
            <button className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white transition hover:bg-blue-700">
              Get Started
            </button>
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;