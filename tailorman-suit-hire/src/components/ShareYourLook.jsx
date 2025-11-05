import React from "react";

export default function ShareYourLook({
  hashtag = "#SuitHireCPT",
  instagram = "suithire_cpt",
  email = "bookings@suithire.co.za",
}) {
  return (
    <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-white/85">
          Share your look with <span className="font-semibold text-white">{hashtag}</span> or tag{" "}
          <span className="font-semibold text-white">@{instagram}</span>
        </p>

        <div className="flex flex-wrap gap-3">
          {/* Instagram button */}
          <a
            href={`https://www.instagram.com/${instagram}/`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#d4af37] px-4 py-2 text-sm font-semibold text-[#d4af37] shadow-[0_0_15px_rgba(212,175,55,0)] transition duration-300 hover:bg-[#d4af37] hover:text-black hover:shadow-[0_0_20px_rgba(212,175,55,0.8)]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-4 w-4"
            >
              <path d="M7.5 2A5.5 5.5 0 0 0 2 7.5v9A5.5 5.5 0 0 0 7.5 22h9a5.5 5.5 0 0 0 5.5-5.5v-9A5.5 5.5 0 0 0 16.5 2h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm6.5 1.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
            </svg>
            Tag us on Instagram
          </a>

          {/* Email button */}
          <a
            href={`mailto:${email}?subject=Share%20My%20Suit%20Hire%20Look`}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#d4af37] px-4 py-2 text-sm font-semibold text-black shadow-[0_0_15px_rgba(212,175,55,0)] transition duration-300 hover:brightness-110 hover:shadow-[0_0_20px_rgba(212,175,55,0.8)]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-4 w-4"
            >
              <path d="M3 4.75A1.75 1.75 0 0 1 4.75 3h14.5A1.75 1.75 0 0 1 21 4.75v14.5A1.75 1.75 0 0 1 19.25 21H4.75A1.75 1.75 0 0 1 3 19.25V4.75Zm16.5 0-7.25 6.5a.75.75 0 0 1-1 0L4 4.75v14.5h16V4.75ZM5.4 4h13.2L12 10.25 5.4 4Z" />
            </svg>
            Email your photos
          </a>
        </div>
      </div>
    </div>
  );
}
