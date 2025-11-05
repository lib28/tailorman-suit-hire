import React from "react";
import { Link } from "react-router-dom";

export default function FeaturedLooks({ items = [] }) {
  if (!items.length) return null;

  return (
    <section className="container px-6 py-16">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <h2 className="font-serif text-3xl text-[#d4af37]">Featured Looks</h2>
        <Link to="/suits" className="text-[#d4af37] underline">
          View all
        </Link>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <article
            key={it.title}
            className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[0_10px_30px_rgba(0,0,0,.15)] transition hover:shadow-[0_20px_40px_rgba(0,0,0,.25)]"
          >
            <div className="relative overflow-hidden">
              {/* soft skeleton background so blank never shows */}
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
                <Link
                  to={`/book?look=${encodeURIComponent(it.title)}`}
                  className="inline-flex items-center justify-center rounded-2xl bg-[#d4af37] px-4 py-2 text-sm font-semibold text-black transition hover:brightness-110"
                >
                  Book this look
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
