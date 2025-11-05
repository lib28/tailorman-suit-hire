import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="container mx-auto px-6 py-8 text-sm text-white/70">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Suit Hire. All rights reserved.</p>
          <p>Green Point Studio · 30A Somerset Square, Cape Town</p>
        </div>
      </div>
    </footer>
  );
}
