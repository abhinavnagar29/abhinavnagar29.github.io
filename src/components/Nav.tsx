import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { profile } from "../data/profile";
import { Download } from "./Icons";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#approach", label: "Approach" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname, hash]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line bg-bg/80 backdrop-blur-lg" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8" aria-label="Primary">
        <Link to="/" className="group flex items-center gap-2.5" aria-label="Abhinav Nagar, home">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink font-mono text-[12px] font-bold text-bg transition-transform group-hover:-rotate-6">an</span>
          <span className="display text-[17px] text-ink">Abhinav Nagar</span>
        </Link>

        <ul className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link to={l.href} className="text-[13px] text-muted transition-colors hover:text-ink">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <ThemeToggle />
          </li>
          <li>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-[13px] font-medium text-bg transition-colors hover:bg-accent hover:text-white"
            >
              Résumé <Download />
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-2 md:hidden">
        <ThemeToggle />
        <button
          className="flex h-9 w-9 items-center justify-center rounded-md text-ink"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-5">
            <span className={`absolute left-0 h-px w-5 bg-current transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-px w-5 bg-current transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line px-5 pb-6 md:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href} className="border-b border-line">
                <Link to={l.href} className="display block py-4 text-2xl text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={profile.resume} download className="mt-5 inline-flex items-center gap-2 text-sm text-accent">
            Download résumé <Download />
          </a>
        </div>
      )}
    </header>
  );
}
