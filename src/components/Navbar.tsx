"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Detect scroll for blur background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer for active section
  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        threshold: 0.6,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const linkClass = (id: string) =>
    `relative transition ${
      active === id
        ? "text-white"
        : "text-gray-400 hover:text-white"
    }`;

  return (
    <nav
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50
      w-[90%] max-w-5xl px-8 py-4 rounded-full
      transition-all duration-300
      backdrop-blur-xl border border-white/10
      ${
        scrolled
          ? "bg-black/70 shadow-[0_0_30px_rgba(168,85,247,0.25)]"
          : "bg-black/30"
      }`}
    >
      <div className="flex justify-between items-center">

        {/* Logo */}
        <div className="font-semibold tracking-wide">
          MN
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-sm">

          <a href="#projects" className={linkClass("projects")}>
            Projects
          </a>

          <a href="#tech" className={linkClass("tech")}>
            Tech Stack
          </a>

          <a href="#about" className={linkClass("about")}>
            About
          </a>

          <a href="#contact" className={linkClass("contact")}>
            Contact
          </a>

        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className=" absolute left-0 top-full mt-4 w-full
                          md:hidden
                          bg-black/90 backdrop-blur-xl
                          rounded-xl p-6
                          border border-white/10
                          flex flex-col gap-4">

          <a href="#projects" onClick={() => setMenuOpen(false)}>
            Projects
          </a>

          <a href="#tech" onClick={() => setMenuOpen(false)}>
            Tech
          </a>

          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>

          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>

        </div>
      )}
    </nav>
  );
}