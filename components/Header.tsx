"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">MYC</span>
            </div>
            <span className="font-bold text-gray-900 text-lg">
              My Yoga <span className="text-purple-600">Class</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/teachers" className="text-gray-600 hover:text-purple-600 font-medium transition-colors">
              Teachers
            </Link>
            <Link href="/pricing" className="text-gray-600 hover:text-purple-600 font-medium transition-colors">
              Pricing
            </Link>
            <Link href="/login" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
              Log in
            </Link>
            <Link
              href="/signup"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              Try Free Class
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-gray-600"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3">
          <Link href="/teachers" className="block py-2 text-gray-700 font-medium" onClick={() => setMobileOpen(false)}>
            Teachers
          </Link>
          <Link href="/pricing" className="block py-2 text-gray-700 font-medium" onClick={() => setMobileOpen(false)}>
            Pricing
          </Link>
          <Link href="/login" className="block py-2 text-gray-700 font-medium" onClick={() => setMobileOpen(false)}>
            Log in
          </Link>
          <Link
            href="/signup"
            className="block w-full text-center bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-3 rounded-full transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            Try Free Class
          </Link>
        </div>
      )}
    </header>
  );
}
