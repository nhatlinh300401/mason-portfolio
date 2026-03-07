"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition
      ${scrolled ? "bg-black/70 backdrop-blur-md border-b border-white/10" : "bg-transparent"}
      `}
    >
      <div className="max-w-6xl mx-auto px-8 py-4 flex justify-between items-center">

        {/* Logo */}
        <div className="text-lg font-semibold">
          Mason Nguyen
        </div>

        {/* Links */}
        <div className="flex gap-8 text-sm text-gray-300">
          <a href="#projects" className="hover:text-white transition">
            Projects
          </a>

          <a href="#tech" className="hover:text-white transition">
            Tech Stack
          </a>

          <a href="#about" className="hover:text-white transition">
            About
          </a>

          <a href="#contact" className="hover:text-white transition">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}