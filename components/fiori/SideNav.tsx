"use client";

import { useState } from "react";

interface NavGroup {
  id: string;
  label: string;
  icon: React.ReactNode;
  items: { label: string; href?: string }[];
}

interface SideNavProps {
  open: boolean;
}

const navGroups: NavGroup[] = [
  {
    id: "auth",
    label: "Authorization Requests",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="3" y="5" width="10" height="8" rx="1" stroke="currentColor" strokeWidth="1.2" />
        <path d="M5.5 5V4a2.5 2.5 0 0 1 5 0v1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="8" cy="9" r="1" fill="currentColor" />
      </svg>
    ),
    items: [
      { label: "Fund Center Auth Request" },
      { label: "Fund Center Request Approval" },
    ],
  },
  {
    id: "grc",
    label: "GRC Access Control",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M8 2L14 5v4c0 3-2.5 5-6 5S2 12 2 9V5L8 2z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M5.5 8l2 2 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    items: [
      { label: "GRC Approval Inbox" },
      { label: "Request Requisitioner Auth" },
    ],
  },
  {
    id: "mdg",
    label: "MDG Master Data",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <ellipse cx="8" cy="5" rx="5" ry="2" stroke="currentColor" strokeWidth="1.2" />
        <path d="M3 5v3c0 1.1 2.24 2 5 2s5-.9 5-2V5" stroke="currentColor" strokeWidth="1.2" />
        <path d="M3 8v3c0 1.1 2.24 2 5 2s5-.9 5-2V8" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
    items: [
      { label: "Master Data Management" },
      { label: "Review MDG Requests" },
      { label: "My Actions / Approvals" },
      { label: "Raise Query" },
      { label: "R-Help" },
    ],
  },
];

export default function SideNav({ open }: SideNavProps) {
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set(["auth", "grc", "mdg"]));

  const toggleGroup = (id: string) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed top-12 left-0 h-[calc(100vh-3rem)] z-40 flex flex-col transition-all duration-300 ease-in-out overflow-hidden ${open ? "w-64" : "w-0"}`}
        style={{ background: "linear-gradient(180deg, #00367A 0%, #002158 100%)" }}
      >
        <div className="w-64 flex flex-col h-full overflow-y-auto">
          {/* Nav header */}
          <div className="px-4 py-3 border-b border-white/10">
            <p className="text-white/60 text-xs uppercase tracking-widest font-medium">Navigation</p>
          </div>

          {/* Home link */}
          <nav className="flex-1 py-2">
            <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-white/90 hover:bg-white/10 transition-colors">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 7L8 2l6 5v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
                <path d="M6 14V9h4v5" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
              </svg>
              Home
            </button>

            {navGroups.map((group) => (
              <div key={group.id}>
                <button
                  onClick={() => toggleGroup(group.id)}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-white/80 hover:bg-white/10 transition-colors"
                >
                  <span className="text-white/70 flex-shrink-0">{group.icon}</span>
                  <span className="flex-1 text-left text-xs font-medium leading-snug">{group.label}</span>
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    className={`flex-shrink-0 transition-transform ${expandedGroups.has(group.id) ? "rotate-180" : ""}`}
                  >
                    <path d="M2 3.5L5 6.5L8 3.5" stroke="rgba(255,255,255,0.6)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                {expandedGroups.has(group.id) && (
                  <div className="bg-black/10">
                    {group.items.map((item) => (
                      <button
                        key={item.label}
                        className="w-full flex items-center gap-2 pl-11 pr-4 py-2 text-xs text-white/70 hover:text-white hover:bg-white/10 transition-colors text-left"
                      >
                        <span className="w-1 h-1 rounded-full bg-white/40 flex-shrink-0" />
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Footer */}
          <div className="px-4 py-3 border-t border-white/10">
            <p className="text-white/30 text-xs">KarmaDhara v1.0</p>
          </div>
        </div>
      </aside>
    </>
  );
}
