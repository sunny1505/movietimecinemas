import { Link } from "react-router-dom";
import logo from "../assets/logo.svg";

export default function Navbar() {
  return (
    <nav className="bg-[#111111] text-white border-b border-gray-800">

      <div className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center">
          <Link to="/">
            <img src={logo} alt="Logo" className="h-10 w-auto" />
          </Link>
        </div>

        {/* Menu */}
        <ul className="hidden md:flex space-x-8 text-sm font-medium">

          <li className="hover:text-yellow-400 cursor-pointer">
            <Link to="/">Home</Link>
          </li>

          <li className="hover:text-yellow-400 cursor-pointer">
            <Link to="/movies">Movies</Link>
          </li>

          <li className="hover:text-yellow-400">
            <Link to="/cinema">Cinema</Link>
          </li>

          <li className="hover:text-yellow-400 cursor-pointer">
            <Link to="/offers">Offers</Link>
          </li>

          {/* <li className="hover:text-yellow-400 cursor-pointer">
            <Link to="/contact">Contact</Link>
          </li> */}

        </ul>

        {/* Buttons */}
        <div className="flex items-center space-x-4">

          <button className="bg-yellow-400 text-black px-4 py-2 rounded-md font-semibold hover:bg-yellow-300 transition">
            Login
          </button>

          {/* Mobile Menu Icon */}
          <button className="md:hidden text-2xl">
            ☰
          </button>

        </div>

      </div>

    </nav>
  );
}
