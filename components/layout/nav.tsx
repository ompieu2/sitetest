"use client";

import Link from "next/link";
import { useState } from "react";
import { FaBars, FaPlus, FaUser, FaXmark } from "react-icons/fa6";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav className="absolute top-0 left-0 w-full z-50 bg-transparent font-inter font-bold text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center transition-transform duration-200 hover:scale-105">
              <img
                src="/octiel-white.png"
                alt="Octiel"
                className="h-12 w-auto"
              />
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <Link href="/game-servers" className="text-white/70 hover:text-white transition">
                Game Servers
              </Link>
              <Link href="/vps" className="text-white/70 hover:text-white transition">
                VPS
              </Link>
              <Link href="/dedicated" className="text-white/70 hover:text-white transition">
                Dedicated
              </Link>
              <Link href="/about" className="text-white/70 hover:text-white transition">
                About
              </Link>
            </div>

            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/login"
                className="flex items-center gap-2 h-11 px-5 rounded-2xl border border-white/10 hover:bg-white/5 transition"
              >
                <FaUser className="w-4 h-4" />
                Login
              </Link>

              {/* Desktop Button - Updated to transparent with stroke */}
              <Link
                href="/deploy"
                className="flex items-center gap-2 h-11 px-5 rounded-2xl bg-transparent border border-white/10 text-white hover:bg-white/5 transition"
              >
                <FaPlus className="w-4 h-4" />
                Deploy Server
              </Link>
            </div>

            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden p-2 rounded-xl border border-white/10 flex items-center justify-center"
            >
              <FaBars className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-0 z-[100] transition-all font-inter font-bold text-white ${
          mobileOpen ? "visible" : "invisible"
        }`}
      >
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <div
          className={`absolute right-0 top-0 h-full w-[85%] max-w-sm bg-[#080810] border-l border-white/10 transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between p-6">
            <img
              src="/octiel-white.png"
              alt="Octiel"
              className="h-10 transition-transform duration-200 hover:scale-105"
            />

            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-xl border border-white/10 flex items-center justify-center"
            >
              <FaXmark className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col p-6 gap-4">
            <Link href="/game-servers" onClick={() => setMobileOpen(false)}>Game Servers</Link>
            <Link href="/vps" onClick={() => setMobileOpen(false)}>VPS</Link>
            <Link href="/dedicated" onClick={() => setMobileOpen(false)}>Dedicated</Link>
            <Link href="/about" onClick={() => setMobileOpen(false)}>About</Link>
          </div>

          <div className="p-6 flex flex-col gap-3">
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="flex justify-center items-center gap-2 h-11 rounded-2xl border border-white/10 hover:bg-white/5 transition"
            >
              <FaUser />
              Login
            </Link>

            {/* Mobile Button - Updated to transparent with stroke */}
            <Link
              href="/deploy"
              onClick={() => setMobileOpen(false)}
              className="flex justify-center items-center gap-2 h-11 rounded-2xl bg-transparent border border-white/10 text-white hover:bg-white/5 transition"
            >
              <FaPlus className="w-4 h-4" />
              Purchase a Server
            </Link>
          </div>
        </div>
      </div>


    </>
  );
}