import React, { useEffect } from "react";

const CN_PID = "pid-019b2b9c-4d11-4ec0-9f4a-3662cbd0867e";

export default function InlineReviews() {
  useEffect(() => {
    if (!document.querySelector('script[src*="commonninja.com/sdk"]')) {
      const s = document.createElement("script");
      s.src = "https://cdn.commoninja.com/sdk/latest/commonninja.js";
      s.defer = true;
      document.body.appendChild(s);
    }
  }, []);

  return (
    <div className="mt-6">
      <div
        className={`commonninja_component ${CN_PID}`}
        style={{
          display: "block",
          borderRadius: "0.75rem",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          background: "rgba(255,255,255,0.05)",
          padding: "0.5rem",
        }}
      />
    </div>
  );
}
