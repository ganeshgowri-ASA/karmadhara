"use client";
import Link from "next/link";
import { useState } from "react";

export default function PortalHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-[#003366] text-white shadow-lg">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-blue-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
            <span className="text-[#003366] font-bold text-sm">KD</span>
          </div>
          <div>
            <div className="font-bold text-base leading-tight">KarmaDhara</div>
            <div className="text-blue-300 text-xs">Enterprise Portal</div>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-blue-200">Welcome, John Smith</span>
          <span className="text-blue-300">|</span>
          <button className="text-blue-200 hover:text-white transition-colors">Logout</button>
        </div>
      </div>
      {/* Nav bar */}
      <nav className="flex items-center gap-1 px-6 py-2 text-sm bg-[#002244]">
        <Link href="/" className="px-3 py-1.5 rounded hover:bg-blue-700 transition-colors text-blue-100 hover:text-white">
          Home
        </Link>
        <Link href="/portal/ehs" className="px-3 py-1.5 rounded bg-blue-600 text-white font-medium">
          My EHS
        </Link>
        <span className="px-3 py-1.5 text-blue-400 cursor-not-allowed">HR Portal</span>
        <span className="px-3 py-1.5 text-blue-400 cursor-not-allowed">Finance</span>
        <span className="px-3 py-1.5 text-blue-400 cursor-not-allowed">Operations</span>
      </nav>
    </header>
  );
}
