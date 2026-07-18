"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About",      href: "#about" },
  { label: "Skills",     href: "#skills" },
  { label: "Projects",   href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact",    href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-[#0D0810]/90 backdrop-blur-md border-b border-[#2D1B3D]" : "bg-transparent"
    }`}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="font-grotesk font-bold text-lg text-gradient">
          FN<span className="text-[#FF2D78]">.</span>
        </span>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <button
                onClick={() => handleNav(l.href)}
                className="text-sm text-[#C9A0BC] hover:text-[#FF85B3] transition-colors mono"
              >
                {l.label}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={() => handleNav("#contact")}
              className="text-sm px-4 py-2 rounded-lg border border-[#FF2D78] text-[#FF2D78] hover:bg-[#FF2D78]/10 transition-all mono glow-pink"
            >
              Hire me ✦
            </button>
          </li>
        </ul>

        <button className="md:hidden text-[#C9A0BC] hover:text-[#FF85B3]" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#0D0810]/95 backdrop-blur-md border-b border-[#2D1B3D] px-6 pb-6">
          <ul className="flex flex-col gap-4 pt-4">
            {links.map((l) => (
              <li key={l.href}>
                <button onClick={() => handleNav(l.href)} className="text-sm text-[#C9A0BC] hover:text-[#FF85B3] transition-colors mono w-full text-left">
                  {l.label}
                </button>
              </li>
            ))}
            <li>
              <button onClick={() => handleNav("#contact")} className="text-sm px-4 py-2 rounded-lg border border-[#FF2D78] text-[#FF2D78] hover:bg-[#FF2D78]/10 transition-all mono w-full">
                Hire me ✦
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
