"use client";

import { useState, useRef, useEffect } from "react";

interface ShellBarProps {
  onMenuToggle: () => void;
  editMode: boolean;
  onEditModeToggle: () => void;
}

export default function ShellBar({ onMenuToggle, editMode, onEditModeToggle }: ShellBarProps) {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="shell-bar h-12 flex items-center px-3 gap-2 z-50 relative" style={{ background: "linear-gradient(135deg, #0070F2 0%, #003B8E 100%)", boxShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>
      {/* Hamburger */}
      <button
        onClick={onMenuToggle}
        className="w-9 h-9 flex flex-col justify-center items-center gap-[5px] rounded hover:bg-white/10 transition-colors flex-shrink-0"
        aria-label="Toggle navigation"
      >
        <span className="w-5 h-0.5 bg-white block" />
        <span className="w-5 h-0.5 bg-white block" />
        <span className="w-5 h-0.5 bg-white block" />
      </button>

      {/* Logo */}
      <div className="flex items-center gap-2 flex-shrink-0 mr-4">
        <div className="w-7 h-7 rounded flex items-center justify-center" style={{ background: "rgba(255,255,255,0.15)" }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="9" r="8" stroke="white" strokeWidth="1.5" />
            <path d="M5 9h8M9 5v8" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <span className="text-white font-semibold text-sm tracking-wide hidden sm:block">KarmaDhara</span>
      </div>

      {/* Search */}
      <div className={`flex items-center gap-2 flex-1 max-w-sm rounded transition-all ${searchFocused ? "bg-white/20 ring-1 ring-white/50" : "bg-white/10"} px-3 h-8`}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0">
          <circle cx="6" cy="6" r="4.5" stroke="rgba(255,255,255,0.8)" strokeWidth="1.2" />
          <path d="M9.5 9.5L12 12" stroke="rgba(255,255,255,0.8)" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          placeholder="Search..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          className="bg-transparent text-white placeholder-white/60 text-xs outline-none flex-1 min-w-0"
        />
      </div>

      <div className="flex-1" />

      {/* Edit Mode Toggle */}
      <button
        onClick={onEditModeToggle}
        title={editMode ? "Exit Edit Mode" : "Edit Home Page"}
        className={`w-9 h-9 flex items-center justify-center rounded transition-colors flex-shrink-0 ${editMode ? "bg-white/25" : "hover:bg-white/10"}`}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M11.5 2.5L13.5 4.5L5.5 12.5H3.5V10.5L11.5 2.5Z" stroke="white" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M10 4L12 6" stroke="white" strokeWidth="1.3" />
        </svg>
      </button>

      {/* Tile Catalog */}
      <button
        className="hidden sm:flex items-center gap-1.5 h-8 px-3 rounded text-white/90 text-xs font-medium hover:bg-white/10 transition-colors flex-shrink-0 border border-white/20"
      >
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
          <rect x="1" y="1" width="4" height="4" rx="0.5" stroke="white" strokeWidth="1.1" />
          <rect x="8" y="1" width="4" height="4" rx="0.5" stroke="white" strokeWidth="1.1" />
          <rect x="1" y="8" width="4" height="4" rx="0.5" stroke="white" strokeWidth="1.1" />
          <rect x="8" y="8" width="4" height="4" rx="0.5" stroke="white" strokeWidth="1.1" />
        </svg>
        Tile Catalog
      </button>

      {/* User Menu */}
      <div className="relative flex-shrink-0" ref={dropdownRef}>
        <button
          onClick={() => setUserMenuOpen((v) => !v)}
          className="flex items-center gap-2 h-9 px-2 rounded hover:bg-white/10 transition-colors"
        >
          <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-semibold select-none">
            GG
          </div>
          <span className="text-white text-xs font-medium hidden md:block">Gowri Ganesh</span>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className={`transition-transform ${userMenuOpen ? "rotate-180" : ""}`}>
            <path d="M2 3.5L5 6.5L8 3.5" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {userMenuOpen && (
          <div className="absolute right-0 top-full mt-1 w-52 bg-white rounded shadow-xl border border-gray-100 py-1 z-50">
            <div className="px-4 py-2.5 border-b border-gray-100">
              <p className="text-xs font-semibold text-gray-800">Gowri Ganesh</p>
              <p className="text-xs text-gray-500 mt-0.5">gowri.ganesh@company.com</p>
            </div>
            {[
              { label: "Personalize Home Page", icon: PersonalizeIcon },
              { label: "User Preferences", icon: PreferencesIcon },
              { label: "Log Out", icon: LogOutIcon },
            ].map(({ label, icon: Icon }) => (
              <button
                key={label}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-xs text-gray-700 hover:bg-blue-50 transition-colors text-left"
                onClick={() => setUserMenuOpen(false)}
              >
                <Icon />
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

function PersonalizeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="7" cy="5" r="2.5" stroke="#0070F2" strokeWidth="1.2" />
      <path d="M2 12c0-2.761 2.239-5 5-5s5 2.239 5 5" stroke="#0070F2" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function PreferencesIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="7" cy="7" r="2" stroke="#0070F2" strokeWidth="1.2" />
      <path d="M7 1v2M7 11v2M1 7h2M11 7h2M3.05 3.05l1.41 1.41M9.54 9.54l1.41 1.41M3.05 10.95l1.41-1.41M9.54 4.46l1.41-1.41" stroke="#0070F2" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function LogOutIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M5 2H2.5A1 1 0 0 0 1.5 3v8a1 1 0 0 0 1 1H5" stroke="#0070F2" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M9 10l3-3-3-3M12 7H5.5" stroke="#0070F2" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
