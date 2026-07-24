import { Link, useLocation } from "react-router-dom";


import home from "../../assets/icon/home.svg";
import about from "../../assets/icon/about.svg";
import project from "../../assets/icon/projects.svg";
import contact from "../../assets/icon/contact.svg";

function NavbarBot() {
    const location = useLocation();

    const navItems = [
        { path: "/", icon: home },
        { path: "/about", icon: about },
        { path: "/projects", icon: project },
        { path: "/contact", icon: contact },
    ]

  return (
    <div className="fixed bottom-5 left-1/2 self-start content-center -translate-x-1/2 w-80 h-15 bg-white/5 backdrop-blur-sm border border-red-500 z-1000 rounded rounded-full lg:hidden">
      <div className="flex h-full items-center justify-center gap-10">
        {navItems.map((item) => (
    <Link
      key={item.path}
      to={item.path}
      className="relative"
    >
      <img
        src={item.icon}
        className={`
          w-6 h-6 transition-all duration-300
          ${location.pathname === item.path
            ? "scale-125"
            : "opacity-70"}
        `}
      />

      <div
        className={`
          absolute -bottom-2 left-1/2 h-1 rounded-full bg-white
          -translate-x-1/2 transition-all duration-300
          ${
            location.pathname === item.path
              ? "w-6 opacity-100"
              : "w-0 opacity-0"
          }
        `}
      />
    </Link>
  ))}
      </div>
    </div>
  );
}

export default NavbarBot;
