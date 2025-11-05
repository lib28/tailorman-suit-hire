import React, { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { whatsappLink } from "../config";

export default function Book() {
  const { search } = useLocation();
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const lookFromQuery = params.get("look") || "";

  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    notes: "",
    look: lookFromQuery,
  });

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const extra = `Name: ${form.name}. Phone: ${form.phone}. Preferred: ${form.date} ${form.time}. Look: ${form.look || "N/A"}. ${form.notes ? "Notes: " + form.notes : ""}`;
    window.open(whatsappLink(extra), "_blank", "noopener,noreferrer");
  };

  return (
    <section className="container px-6 py-16">
      <h1 className="font-serif text-3xl text-[#d4af37]">Book a Fitting</h1>
      <p className="mt-2 text-white/80">
        Choose a preferred date and time. We’ll confirm via WhatsApp.
      </p>

      {/* WhatsApp quick CTA */}
      <div className="mt-6">
        <a
          href={whatsappLink("I’d like to book a fitting.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3 font-medium text-black shadow-[0_10px_30px_rgba(0,0,0,.25)] transition hover:brightness-110"
        >
          {/* WhatsApp icon */}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className="h-4 w-4">
            <path d="M380.9 97.1C339 55.2 283.2 32 224.1 32 106.1 32 8.1 130 8.1 248c0 43.7 11.5 86.4 33.3 123.8L0 480l111.7-41.1c35.2 19.2 74.9 29.3 115 29.3h.1c118 0 216-98 216-216 .1-59.1-23.1-114.9-61.9-155.1zM224.8 438.7h-.1c-36.6 0-72.4-9.8-103.7-28.3l-7.4-4.4-66.3 24.4 22.1-68.1-4.9-7.8C49 323.5 38.7 286 38.7 248.1 38.7 147 120.9 64.8 222 64.8c57.5 0 111.6 22.4 152.3 63.1 40.7 40.7 63.1 94.8 63 152.3 0 101.1-82.2 183.5-182.5 183.5zm101.2-138.7c-5.5-2.8-32.6-16.1-37.7-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.5 21.7-3.2 3.7-6.4 4.2-11.9 1.4-5.5-2.8-23.3-8.6-44.4-27.5-16.4-14.6-27.5-32.7-30.7-38.2s-.3-8.5 2.5-11.3c2.6-2.6 5.6-6.7 8.3-10.1 2.8-3.4 3.7-5.6 5.6-9.4 1.9-3.7.9-7-0.5-9.8-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-7-.2-10.8-.2s-9.8 1.4-15 7c-5.1 5.6-19.6 19.2-19.6 46.8s20.1 54.2 22.9 57.9c2.8 3.7 39.5 60.3 95.7 84.5 13.4 5.8 23.8 9.2 31.9 11.8 13.4 4.3 25.6 3.7 35.2 2.2 10.7-1.6 32.6-13.3 37.2-26.2 4.6-12.8 4.6-23.7 3.2-26.2-1.3-2.6-5-4.1-10.5-6.9z"/>
          </svg>
          Message us on WhatsApp
        </a>
      </div>

      {/* Simple booking form → opens WhatsApp with details */}
      <form onSubmit={onSubmit} className="mt-8 grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm text-white/80">Full name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={onChange}
              required
              className="mt-1 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-white outline-none placeholder:text-white/40 focus:border-[#d4af37]"
              placeholder="Your name"
            />
          </label>

          <label className="block">
            <span className="text-sm text-white/80">Phone (WhatsApp)</span>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={onChange}
              required
              className="mt-1 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-white outline-none placeholder:text-white/40 focus:border-[#d4af37]"
              placeholder="e.g. 072 000 0000"
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="text-sm text-white/80">Preferred date</span>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={onChange}
              required
              className="mt-1 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-white outline-none focus:border-[#d4af37]"
            />
          </label>

          <label className="block">
            <span className="text-sm text-white/80">Preferred time</span>
            <input
              type="time"
              name="time"
              value={form.time}
              onChange={onChange}
              required
              className="mt-1 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-white outline-none focus:border-[#d4af37]"
            />
          </label>

          <label className="block">
            <span className="text-sm text-white/80">Look (optional)</span>
            <input
              type="text"
              name="look"
              value={form.look}
              onChange={onChange}
              className="mt-1 w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-white outline-none placeholder:text-white/40 focus:border-[#d4af37]"
              placeholder="e.g. Black Tux · Peak Lapel"
            />
          </label>
        </div>

        <label className="block">
          <span className="text-sm text-white/80">Notes (optional)</span>
          <textarea
            name="notes"
            value={form.notes}
            onChange={onChange}
            rows={3}
            className="mt-1 w-full resize-y rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-white outline-none placeholder:text-white/40 focus:border-[#d4af37]"
            placeholder="Measurements, special requests, etc."
          />
        </label>

        <div className="mt-2 flex gap-3">
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-2xl bg-[#d4af37] px-5 py-3 font-semibold text-black transition hover:brightness-110"
          >
            Send via WhatsApp
          </button>

          <a
            href={whatsappLink("I’d like to book a fitting.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-2xl border border-[#d4af37] px-5 py-3 font-semibold text-[#d4af37] transition hover:bg-[#d4af37] hover:text-black"
          >
            Chat now
          </a>
        </div>
      </form>
    </section>
  );
}
