import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

export default function AppLayout() {
  return (
    <div className="min-h-dvh bg-neutral-900 text-white flex flex-col">
      <Header />
      <div className="flex-1">
        <Outlet /> {/* child pages render here */}
      </div>
      <Footer />
    </div>
  );
}
