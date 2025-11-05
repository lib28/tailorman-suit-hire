import React, { useEffect } from "react";

export default function InstagramFeed() {
  // Ensure the Elfsight script exists (safe reload)
  useEffect(() => {
    if (!document.querySelector('script[src*="elfsightcdn.com/platform.js"]')) {
      const s = document.createElement("script");
      s.src = "https://elfsightcdn.com/platform.js";
      s.async = true;
      document.body.appendChild(s);
    }
  }, []);

  // 🔁 Function to reload the feed dynamically
  const handleRefresh = () => {
    try {
      // Re-initialize Elfsight if already loaded
      if (window.Eapps && window.Eapps.InstagramFeed) {
        window.Eapps.InstagramFeed.reload();
      } else if (window.Elfsight) {
        window.Elfsight.refresh && window.Elfsight.refresh();
      } else {
        // Fallback: remove the app div and recreate it
        const app = document.querySelector(
          ".elfsight-app-bf6c2e55-f3a0-4d14-aadf-841b245d07f2"
        );
        if (app) {
          const clone = app.cloneNode(false);
          app.parentNode.replaceChild(clone, app);
          const s = document.createElement("script");
          s.src = "https://elfsightcdn.com/platform.js";
          s.async = true;
          document.body.appendChild(s);
        }
      }
    } catch (e) {
      console.error("Elfsight reload failed:", e);
    }
  };

  return (
    <section className="container w-full block overflow-visible px-4 md:px-6 py-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <h2 className="font-serif text-2xl md:text-3xl text-[#d4af37]">
          From Instagram
        </h2>
        <div className="flex items-center gap-4">
          <a
            href="https://www.instagram.com/suithire_cpt/"
            target="_blank"
            rel="noreferrer"
            className="text-sm md:text-base text-[#d4af37] underline hover:brightness-125 transition"
          >
            @suithire_cpt
          </a>

          {/* 🔁 Refresh button */}
          <button
            onClick={handleRefresh}
            className="text-sm text-[#d4af37] border border-[#d4af37]/50 px-2 py-1 rounded-lg hover:bg-[#d4af37]/10 transition"
          >
            ↻ Refresh
          </button>
        </div>
      </div>

      {/* Elfsight widget */}
      <div className="mt-4 w-full block">
        <div
          className="elfsight-app-bf6c2e55-f3a0-4d14-aadf-841b245d07f2"
          data-elfsight-app-lazy
          style={{ minHeight: 220 }}
        />
      </div>
    </section>
  );
}
