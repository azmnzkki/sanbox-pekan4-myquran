"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Deteksi scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#EB5B00]/95 backdrop-blur-md shadow-lg"
          : "bg-[#EB5B00]"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold tracking-wide translation-text"
        >
          myQur&apos;an
        </Link>

        {/* Menu Desktop */}
        <nav className="hidden md:flex gap-6">
          <Link
            href="/"
            className="hover:text-yellow-200 transition translation-text"
          >
            Home
          </Link>
          <Link
            href="/bookmars"
            className="hover:text-yellow-200 transition translation-text"
          >
            Bookmark
          </Link>
        </nav>

        {/* Tombol Hamburger */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Menu Mobile */}
      {isOpen && (
        <nav className="md:hidden bg-[#EB5B00] px-4 pb-4 flex flex-col gap-3">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="hover:text-yellow-200 transition translation-text"
          >
            Home
          </Link>
          <Link
            href="/bookmars"
            onClick={() => setIsOpen(false)}
            className="hover:text-yellow-200 transition translation-text"
          >
            Bookmark
          </Link>
        </nav>
      )}
    </header>
  );
}
