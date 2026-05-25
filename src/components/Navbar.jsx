import React from "react";
import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/30 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between h-20">
          <Link
            to="/"
            className="text-white text-2xl font-bold tracking-wide cursor-pointer transition duration-300 hover:text-cyan-400"
          >
            Taufeeq
          </Link>
          <ul className="hidden md:flex items-center gap-10 text-white font-medium">
            <li className="group relative cursor-pointer">
              <Link
                to="/about"
                className="transition duration-300 group-hover:text-cyan-400"
              >
                About
              </Link>

              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </li>

            <li className="group relative cursor-pointer">
              <Link
                to="/achievement"
                className="transition duration-300 group-hover:text-cyan-400"
              >
                Achievements
              </Link>

              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </li>

            <li className="group relative cursor-pointer">
              <Link
                to="/project"
                className="transition duration-300 group-hover:text-cyan-400"
              >
                Projects
              </Link>

              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </li>
            <li className="group relative cursor-pointer">
              <Link
                to="/contact"
                className="transition duration-300 group-hover:text-cyan-400"
              >
                Contact Me
              </Link>

              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </li>
          </ul>

          {/* Resume Button */}
          <Link
            to="/resume"
            className="hidden md:block px-5 py-2 rounded-xl bg-cyan-500 text-black font-semibold transition duration-300 hover:bg-cyan-400 hover:scale-105 shadow-lg shadow-cyan-500/20"
          >
            Resume
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
