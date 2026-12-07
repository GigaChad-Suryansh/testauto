"use client";

import Link from "next/link";
import { Search, Bell, User } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#141414]/90 backdrop-blur-md" : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-4 md:px-12 h-16">
        {/* Logo */}
        <div className="flex items-center gap-8">
          <Link href="/" className="text-2xl font-bold tracking-tight text-[#e50914]">
            TA
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link href="/" className="text-white hover:text-zinc-300 transition">
              Home
            </Link>
            <Link href="/#programming" className="text-zinc-300 hover:text-white transition">
              Programming
            </Link>
            <Link href="/#travel" className="text-zinc-300 hover:text-white transition">
              Travel
            </Link>
            <Link href="/#music" className="text-zinc-300 hover:text-white transition">
              Music
            </Link>
          </nav>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <button className="text-white hover:text-zinc-300 transition" aria-label="Search">
            <Search className="w-5 h-5" />
          </button>
          <button className="text-white hover:text-zinc-300 transition hidden sm:block" aria-label="Notifications">
            <Bell className="w-5 h-5" />
          </button>
          <button className="w-8 h-8 rounded bg-zinc-700 flex items-center justify-center hover:bg-zinc-600 transition">
            <User className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
