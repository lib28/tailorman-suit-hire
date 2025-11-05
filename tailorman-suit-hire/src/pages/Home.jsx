import React from "react";
import InstagramFeed from "../components/InstagramFeed";

const PHONE_E164 = "27842308375"; // +27 84 230 8375

export default function Home() {
  // Put your JPGs into /public/looks/ and reference them like "/looks/file.jpg"
  const looks = [
    { title: "Black Tux · Peak Lapel", tagline: "Black-tie essential · Satin trim", img: "/looks/black-tux.jpg" },
    { title: "Charcoal Two-Piece",      tagline: "Trim silhouette · Modern cut",    img: "/looks/charcoal.jpg" },
    { title: "Navy Executive",          tagline: "Business formal · Notch lapel",   img: "/looks/navy.jpg" },
    { title: "Royal Blue Suit",         tagline: "Evening ready · Slim fit",        img: "/looks/royal-blue-suit.jpg" },
    { title: "Burgundy Velvet",         tagline: "Statement tux · Shawl lapel",     img: "/looks/burgundy-velvet.jpg" },
    { title: "Sand Linen Suit",         tagline: "Beach weddings · Lightweight",    img: "/looks/sand-linen.jpg" },
  ];

  const waText = (lookTitle) =>
    encodeURIComponent(`Hi! I'd like to book a fitting at Suit Hire.\nLook: ${lookTitle || "General booking"}`);

  return (
    <>
      {/* HERO (reduced vertical gap / bigger logo room) */}
      <section className="relative">
        <div className="absolute inset-0 -z-10">
          <div
            className="h-[72vh] w-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        </div>

        <div className="container flex h-[40vh] flex-col justify-end px-6 pb-2">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#d4af37]/40 px-3 py-1 text-xs uppercase tracking-wide text-[#d4af37]">
            Green Point • Cape Town
          </span>

          <h1 className="mt-3 max-w-3xl font-serif text-5xl leading-tight text-[#d4af37] md:text-6xl">
            Suit Hire
          </h1>

          <p className="mt-2 max-w-2xl text-base md:text-lg text-white/85">
            Premium fabrics. Modern cuts. Same-day options for last-minute events.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${PHONE_E164}?text=${encodeURIComponent(
                "Hi there! I'm interested in booking a fitting at Suit Hire."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-2xl bg-[#d4af37] px-5 py-3 font-medium text-black shadow-[0_10px_30px_rgba(0,0,0,.25)] transition hover:brightness-110"
            >
              Book a Fitting
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/70">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-[#d4af37]" />
              Green Point Studio · 30A Somerset Square
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-[#d4af37]" />
              Weddings · Black-tie · Matric Balls
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-[#d4af37]" />
              Alterations & Tailoring
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED LOOKS */}
      <section className="container px-6 py-12 md:py-16">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-serif text-3xl text-[#d4af37]">Featured Looks</h2>
          <a
            href={`https://wa.me/${PHONE_E164}?text=${encodeURIComponent(
              "Hi! I'd like to book a general fitting at Suit Hire."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#d4af37] underline"
          >
            Book a fitting
          </a>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {looks.map((it) => (
            <article
              key={it.title}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_10px_30px_rgba(0,0,0,.15)] transition hover:shadow-[0_20px_40px_rgba(0,0,0,.25)]"
            >
              <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-black/20" />
                <img
                  src={it.img || "/looks/placeholder.jpg"}
                  alt={it.title}
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    if (!e.currentTarget.dataset.fallback) {
                      e.currentTarget.dataset.fallback = "1";
                      e.currentTarget.src = "/looks/placeholder.jpg";
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              <div className="p-5">
                <h3 className="text-lg font-medium text-white">{it.title}</h3>
                {it.tagline && <p className="mt-1 text-white/70">{it.tagline}</p>}
                <div className="mt-4">
                  <a
                    href={`https://wa.me/${PHONE_E164}?text=${waText(it.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-2xl bg-[#d4af37] px-4 py-2 text-sm font-semibold text-black transition hover:brightness-110"
                  >
                    Book this look
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* INSTAGRAM FEED (component) */}
      <InstagramFeed />
    </>
  );
}
