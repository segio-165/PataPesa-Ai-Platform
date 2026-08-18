"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 hero-gradient rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">PP</span>
            </div>
            <Link href="/" className="flex flex-col">
              <span className="text-lg font-bold text-blue-800 leading-tight">
                PataPesa-AI
              </span>
              <span className="text-[10px] text-gray-500 -mt-0.5 leading-tight">
                Kenya's Trusted Finance Platform
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            <Link href="/" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors">
              Home
            </Link>
            <Link href="/dashboard/user" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors">
              Find Providers
            </Link>
            <Link href="/chat" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors">
              💬 MONEYai
            </Link>
            <Link href="/login" className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors">
              Sign In
            </Link>
            <Link href="/register" className="ml-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 text-sm">
              Get Started
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 rounded-md text-gray-600 hover:bg-gray-100">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden py-3 space-y-1 border-t border-gray-100">
            <Link href="/" className="block px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100">Home</Link>
            <Link href="/dashboard/user" className="block px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100">Find Providers</Link>
            <Link href="/chat" className="block px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100">💬 MONEYai</Link>
            <Link href="/login" className="block px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100">Sign In</Link>
            <Link href="/register" className="block mx-3 mt-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 text-sm text-center">Get Started</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
