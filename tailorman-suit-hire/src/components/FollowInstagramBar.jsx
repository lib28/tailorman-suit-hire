import React from "react";

export default function FollowInstagramBar({ handle = "suithire_cpt", href = "https://www.instagram.com/suithire_cpt/" }) {
  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm">
      <div className="text-white/85">
        Follow us on <span className="font-semibold text-white">@{handle}</span>
      </div>

      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#d4af37] px-4 py-2 text-sm font-semibold text-black shadow-[0_0_15px_rgba(212,175,55,0)] transition duration-300 hover:brightness-110 hover:shadow-[0_0_20px_rgba(212,175,55,0.8)]"
        aria-label={`Open Instagram profile ${handle}`}
      >
        {/* Instagram icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-4 w-4"
        >
          <path d="M7.5 2A5.5 5.5 0 0 0 2 7.5v9A5.5 5.5 0 0 0 7.5 22h9a5.5 5.5 0 0 0 5.5-5.5v-9A5.5 5.5 0 0 0 16.5 2h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm6.5 1.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
        </svg>
        Open Instagram
      </a>
    </div>
  );
}
