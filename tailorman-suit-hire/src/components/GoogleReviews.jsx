import React, { useEffect, useState, useRef } from "react";

function Stars({ value = 0 }) {
  const rounded = Math.round(value);
  return (
    <div className="flex items-center text-[#d4af37]" aria-label={`${value} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
             className={`h-4 w-4 ${i < rounded ? "fill-current" : "fill-none"} stroke-current`}>
          <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.785 1.401 8.168L12 18.897l-7.335 3.866 1.401-8.168L.132 9.21l8.2-1.192L12 .587z"/>
        </svg>
      ))}
    </div>
  );
}

export default function GoogleReviews({
  name = "Suit Hire Somerset Square Cape Town",
  maxReviews = 6,
  className = "",
  forceRefresh = false,
}) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const scrollerRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    const dev = window.location.port === "8888";
    const path = dev ? "/.netlify/functions/places_serpapi" : "/api/places_serpapi";
    const url = new URL(path, window.location.origin);
    url.searchParams.set("name", name);
    url.searchParams.set("max", String(maxReviews));
    if (forceRefresh) url.searchParams.set("force", "1");

    fetch(url.toString())
      .then(async (res) => {
        const ct = res.headers.get("content-type") || "";
        if (!res.ok) {
          const text = await res.text();
          throw new Error(`HTTP ${res.status}${ct.includes("html") ? " (HTML response)" : ""}: ${text.slice(0, 200)}`);
        }
        if (!ct.includes("application/json")) {
          const text = await res.text();
          throw new Error(`Unexpected response (not JSON): ${text.slice(0, 200)}`);
        }
        return res.json();
      })
      .then((json) => { if (isMounted) { setData(json); setError(null); } })
      .catch((e) => { if (isMounted) setError(e.message || "Failed to load reviews"); })
      .finally(() => { if (isMounted) setLoading(false); });

    return () => { isMounted = false; };
  }, [name, maxReviews, forceRefresh]);

  if (loading) {
    return (
      <div className={`w-full max-w-3xl rounded-2xl p-4 bg-neutral-950 text-neutral-200 shadow-lg ${className}`}>
        <div className="animate-pulse space-y-4">
          <div className="h-6 w-48 bg-neutral-800 rounded" />
          <div className="h-4 w-80 bg-neutral-800 rounded" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-xl border border-neutral-800 p-4 space-y-3">
                <div className="h-4 w-32 bg-neutral-800 rounded" />
                <div className="h-4 w-full bg-neutral-800 rounded" />
                <div className="h-4 w-2/3 bg-neutral-800 rounded" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`max-w-3xl rounded-2xl p-4 bg-red-950/60 text-red-100 border border-red-400 ${className}`}>
        <p className="font-semibold">Couldn’t load Google reviews.</p>
        <p className="text-sm opacity-80 break-words">{String(error)}</p>
      </div>
    );
  }

  const { name: placeName, rating, user_ratings_total, reviews = [] } = data || {};

  return (
    <section className={`w-full max-w-3xl rounded-2xl p-6 bg-neutral-950 text-neutral-100 border border-neutral-800 shadow-lg ${className}`}>
      <header className="flex items-center justify-between gap-4 mb-4">
        <div>
          <h3 className="text-xl font-semibold">{placeName || "Google Reviews"}</h3>
          <div className="flex items-center gap-2 text-sm text-neutral-300">
            <Stars value={rating || 0} />
            <span>{rating?.toFixed ? rating.toFixed(1) : rating}/5</span>
            {user_ratings_total ? <span>• {user_ratings_total} ratings</span> : null}
          </div>
        </div>
      </header>

      {reviews.length === 0 ? (
        <p className="text-neutral-300">No public reviews found.</p>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs text-neutral-400">Swipe on mobile • Scroll on desktop</div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => scrollerRef.current?.scrollBy({ left: -320, behavior: "smooth" })}
                className="px-2 py-1 text-xs rounded border border-neutral-700 hover:border-neutral-500"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => scrollerRef.current?.scrollBy({ left: 320, behavior: "smooth" })}
                className="px-2 py-1 text-xs rounded border border-neutral-700 hover:border-neutral-500"
              >
                Next
              </button>
            </div>
          </div>

          <div
            ref={scrollerRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 [-ms-overflow-style:none] [scrollbar-width:none]"
            style={{ scrollbarWidth: "none" }}
          >
            {reviews.map((r, idx) => (
              <article
                key={idx}
                className="snap-center min-w-[280px] max-w-[320px] shrink-0 rounded-xl border border-neutral-800 bg-neutral-900 p-4 space-y-3"
              >
                <div className="flex items-center gap-3">
                  {r.profile_photo_url ? (
                    <img src={r.profile_photo_url} alt={r.author_name} className="h-8 w-8 rounded-full" />
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-neutral-800" />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{r.author_name || "Google user"}</p>
                    <p className="text-xs text-neutral-400">{r.relative_time_description || ""}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Stars value={r.rating || 0} />
                  {r.rating ? <span className="text-xs text-neutral-300">{r.rating}/5</span> : null}
                </div>
                {r.text ? <p className="text-sm leading-relaxed text-neutral-200">{r.text}</p> : null}
              </article>
            ))}
          </div>
        </div>
      )}

      <footer className="mt-4 text-xs text-neutral-400">
        <span>Cached daily • Provider: SerpAPI</span>
      </footer>
    </section>
  );
}
