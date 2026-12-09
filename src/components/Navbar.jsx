import { Link } from "react-router-dom";
import icon from "../assets/icon/navbar-icon.png";

function Navbar() {
  return (
    <nav
      className="lg:block
    relative z-20
    bg-[#222]
    px-4 py-4
    shadow-xl
    sm:px-6
    lg:px-30"
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-xl font-bold text-white justify-center">
            <Link to="/" className="transition duration-100 hover:text-[#169976]">
              mhmd7uLL
            </Link>
          </div>
        </div>

        {/* Desktop / large: show links; Mobile/Tablet: hide links and show hamburger */}
        <ul className="hidden md:flex flex-wrap items-center justify-center gap-4 text-sm font-semibold text-white md:gap-6 md:text-base">
          <li className="transition duration-150 hover:text-[#169976]">
            <Link to="/about">About</Link>
          </li>
          <li className="transition duration-150 hover:text-[#169976]">
            <Link to="/projects">Projects</Link>
          </li>
          <li className="transition duration-150 hover:text-[#169976]">
            <Link to="/contact">Contact</Link>
          </li>
        </ul>

        <div className="lg:hidden">
          <img src={icon} className="w-10 h-10"></img>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
