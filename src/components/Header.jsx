import { NavLink } from "react-router-dom";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const navItems = [
    { to: "/", label: "Home" },
    { to: "/TentangKami", label: "Tentang Kami" },
    { to: "/Layanan", label: "Layanan" },
    { to: "/Login", label: "Login" },
  ];

  return (
    <nav className="bg-blue-950 text-white fixed top-0 left-0 w-full z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2">
          <span className="text-2xl font-extrabold tracking-wide font-serif">
            LegalKita <span className="text-blue-300">ID</span>
          </span>
        </NavLink>

        {/* Desktop Nav */}
        <ul className="hidden md:flex space-x-2 lg:space-x-6 text-sm lg:text-base items-center">
          {navItems.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  isActive
                    ? "text-blue-300 font-semibold border-b-2 border-blue-300 px-3 py-1 transition"
                    : "text-gray-200 hover:text-blue-300 px-3 py-1 transition"
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Hamburger Button */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-white text-3xl focus:outline-none transition"
            aria-label="Toggle menu"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-0 left-0 w-full h-full bg-black bg-opacity-40 z-40 transition-opacity duration-300 ${
          menuOpen ? "block" : "hidden"
        }`}
        onClick={toggleMenu}
      ></div>
      <div
        className={`md:hidden fixed top-0 right-0 w-3/4 max-w-xs h-full bg-blue-950 z-50 shadow-lg transform transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-blue-900">
          <span className="text-xl font-bold font-serif">
            LegalKita <span className="text-blue-300">ID</span>
          </span>
          <button
            onClick={toggleMenu}
            className="text-white text-2xl focus:outline-none"
            aria-label="Close menu"
          >
            <FiX />
          </button>
        </div>
        <ul className="flex flex-col gap-2 px-6 py-6">
          {navItems.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium transition duration-150 ${
                    isActive
                      ? "bg-blue-700 text-white"
                      : "text-gray-200 hover:bg-blue-800 hover:text-white"
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Header;
