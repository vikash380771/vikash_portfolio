"use client";
import { useEffect, useState } from "react";
import { Menu, X, FileText } from "lucide-react";
import { profile } from "../data";
import Avatar from "./Avatar";

const nav = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const t = setTimeout(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className="sticky top-0 z-40 transition-[background-color,border-color] duration-200"
      style={{
        background: scrolled || open ? "rgba(255,255,255,0.85)" : "transparent",
        backdropFilter: scrolled || open ? "saturate(180%) blur(12px)" : "none",
        borderBottom: `1px solid ${scrolled || open ? "var(--line)" : "transparent"}`,
      }}
    >
      <div className="wrap flex items-center justify-between gap-4 h-[68px]">
        <a href="#top" className="no-underline flex items-center gap-2.5" aria-label={`${profile.name}, back to top`}>
          <Avatar size={36} />
          <span className="display font-bold text-[1.02rem]">{profile.name}</span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Sections">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="nav-link">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={profile.links.resume} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm hidden sm:inline-flex">
            <FileText size={15} /> Résumé
          </a>
          <button
            className="md:hidden w-10 h-10 grid place-items-center rounded-lg cursor-pointer"
            style={{ border: "1px solid var(--line)", background: "var(--panel)" }}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden" style={{ borderTop: "1px solid var(--line)" }}>
          <nav className="wrap py-4 flex flex-col gap-1" aria-label="Sections">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="nav-link py-2 text-[1.02rem]">
                {n.label}
              </a>
            ))}
            <a href={profile.links.resume} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm self-start mt-2 sm:hidden">
              <FileText size={15} /> Résumé
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
