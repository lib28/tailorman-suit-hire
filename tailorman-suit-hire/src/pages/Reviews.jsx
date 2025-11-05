import React from "react";
import GoogleReviews from "../components/GoogleReviews"; // SerpAPI-based widget

const PHONE_E164 = "27842308375";

export default function Reviews() {
  return (
    <section className="container px-4 md:px-6 py-10 md:py-14">
      {/* ---- Header ---- */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <h1 className="font-serif text-2xl md:text-3xl text-[#d4af37]">
          Reviews
        </h1>

        <a
          href={`https://wa.me/${PHONE_E164}?text=${encodeURIComponent(
            "Hi there! I'd like to book a fitting at Suit Hire."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-lg bg-[#d4af37] px-3.5 py-2 text-sm font-semibold text-black hover:brightness-110"
        >
          Book on WhatsApp
        </a>
      </div>

      {/* ---- Description ---- */}
      <p className="mt-2 text-white/80 text-sm md:text-base">
        These are our latest Google reviews. New reviews appear automatically every day.
      </p>

      {/* ---- Reviews Widget (SerpAPI) ---- */}
      <div className="mt-8">
        <GoogleReviews
          name="Suit Hire Somerset Square Cape Town"  // << use business name for SerpAPI
          maxReviews={6}
          className="mx-auto"
          // forceRefresh // uncomment if you want to bypass cache while testing
        />
      </div>
    </section>
  );
}
