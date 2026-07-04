import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative z-20 bg-gray-900/95 px-4 py-4 shadow-xl sm:px-6 lg:px-10">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-xl font-bold text-white">
            <Link to="/" className="transition duration-100 hover:text-red-500">
              mhmd7uLL
            </Link>
          </div>
        </div>

        {/* Desktop / large: show links; Mobile/Tablet: hide links and show hamburger */}
        <ul className="hidden md:flex flex-wrap items-center justify-center gap-4 text-sm font-semibold text-white md:gap-6 md:text-base">
          <li className="transition duration-300 hover:text-red-600">
            <Link to="/about">About</Link>
          </li>
          <li className="transition duration-300 hover:text-red-600">
            <Link to="/projects">Projects</Link>
          </li>
          <li className="transition duration-300 hover:text-red-600">
            <Link to="/contact">Contact</Link>
          </li>
        </ul>

        {/* Hamburger button visible on md and below */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-white hover:bg-gray-800/60 focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          {open ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

        {/* Mobile/Tablet dropdown menu */}
        {open && (
          <div className="absolute left-4 right-4 top-full mt-3 rounded-lg bg-gray-900/95 p-4 shadow-lg md:hidden">
            <ul className="flex flex-col items-center gap-3 text-sm font-semibold text-white">
              <li className="w-full text-center transition duration-300 hover:text-red-600">
                <Link to="/about" onClick={() => setOpen(false)}>
                  About
                </Link>
              </li>
              <li className="w-full text-center transition duration-300 hover:text-red-600">
                <Link to="/projects" onClick={() => setOpen(false)}>
                  Projects
                </Link>
              </li>
              <li className="w-full text-center transition duration-300 hover:text-red-600">
                <Link to="/contact" onClick={() => setOpen(false)}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
