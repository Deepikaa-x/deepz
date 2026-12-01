import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "../data/profile";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = () => setOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[rgba(251,248,255,0.8)] backdrop-blur-xl border-b border-lav/40 shadow-sm shadow-lav-deep/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="font-bold text-lg text-ink tracking-tight">
          <span className="text-gradient">Deepika</span>
          <span className="text-mist">PS</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex gap-6 items-center">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-mist hover:text-lav-deep transition-colors duration-200 font-medium"
            >
              {l.label}
            </a>
          ))}
          <a
            href={profile.resume}
            download
            className="text-sm bg-gradient-to-r from-lav-deep to-lav hover:opacity-90 transition-opacity text-white font-semibold px-4 py-1.5 rounded-full shadow-lg shadow-lav-deep/25"
          >
            Resume
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden text-ink hover:text-lav-deep"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="bg-[rgba(251,248,255,0.98)] backdrop-blur-xl px-6 pb-6 pt-2 flex flex-col gap-4 border-b border-lav/40">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={handleNav}
              className="text-mist hover:text-lav-deep transition-colors text-sm font-medium"
            >
              {l.label}
            </a>
          ))}
          <a
            href={profile.resume}
            download
            onClick={handleNav}
            className="text-sm bg-gradient-to-r from-lav-deep to-lav text-white font-semibold px-4 py-2 rounded-full text-center shadow-lg shadow-lav-deep/25"
          >
            Download Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
