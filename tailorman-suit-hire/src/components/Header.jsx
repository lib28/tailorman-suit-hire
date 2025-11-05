import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/suit-hire-logo.png";

const PHONE_E164 = "27842308375"; // +27 84 230 8375

export default function Header() {
  const [open, setOpen] = useState(false);
  const navLinkClasses =
    "block px-3 py-2 text-sm font-medium tracking-wide text-white/90 hover:text-[#d4af37]";

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-sm">
      {/* Top bar (very compact) */}
      <div className="container mx-auto max-w-screen-xl flex items-center justify-between px-4 py-2">
        {/* Logo (smaller) */}
        <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-2">
          <img
            src={logo}
            alt="Suit Hire"
            className="w-32 md:w-40 h-auto"   // reduced from 56/64
            loading="eager"
            decoding="async"
          />
        </Link>

        {/* Desktop nav (tight spacing) */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-x-5">
            {["/", "/about", "/reviews"].map((path, i) => (
              <li key={path}>
                <NavLink
                  to={path}
                  onClick={() => setOpen(false)}
                  className={navLinkClasses}
                >
                  {["Home", "About", "Reviews"][i]}
                </NavLink>
              </li>
            ))}
            <li>
              <a
                href={`https://wa.me/${PHONE_E164}?text=${encodeURIComponent(
                  "Hi there! I'm interested in booking a fitting at Suit Hire."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-lg bg-[#d4af37] px-3.5 py-2 text-sm font-semibold text-black shadow-[0_4px_12px_rgba(0,0,0,.25)] transition hover:brightness-110"
              >
                Book
              </a>
            </li>
          </ul>
        </nav>

        {/* Mobile CTA + hamburger */}
        <div className="md:hidden flex items-center gap-2">
          <a
            href={`https://wa.me/${PHONE_E164}?text=${encodeURIComponent(
              "Hi there! I'm interested in booking a fitting at Suit Hire."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-md bg-[#d4af37] px-3 py-1.5 text-xs font-semibold text-black"
          >
            Book
          </a>
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-white/15 text-white hover:bg-white/5"
          >
            {open ? (
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown (also compact) */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-black/95">
          <nav className="container mx-auto px-4 py-2">
            <ul className="flex flex-col text-sm">
              {["Home", "About", "Reviews"].map((label, i) => (
                <li key={label}>
                  <NavLink
                    to={["/", "/about", "/reviews"][i]}
                    onClick={() => setOpen(false)}
                    className={navLinkClasses}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
              <li className="mt-1 pb-1">
                <a
                  href={`https://wa.me/${PHONE_E164}?text=${encodeURIComponent(
                    "Hi there! I'm interested in booking a fitting at Suit Hire."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="block w-full text-center rounded-md bg-[#d4af37] px-3 py-2 font-semibold text-black hover:brightness-110"
                >
                  Book a Fitting
                </a>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
