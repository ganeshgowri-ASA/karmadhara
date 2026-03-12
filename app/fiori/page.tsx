"use client";

import { useState } from "react";
import ShellBar from "@/components/fiori/ShellBar";
import SideNav from "@/components/fiori/SideNav";
import TileGroup from "@/components/fiori/TileGroup";

/* ------------------------------------------------------------------ */
/*  Icon helpers                                                         */
/* ------------------------------------------------------------------ */

function Icon({ paths }: { paths: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d={paths} stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const icons = {
  fundAuth: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect x="4" y="7" width="12" height="10" rx="1.5" stroke="white" strokeWidth="1.3" />
      <path d="M7 7V5.5a3 3 0 0 1 6 0V7" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="10" cy="12" r="1.5" fill="white" />
    </svg>
  ),
  fundApproval: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M4 11l4 4 8-8" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="3" y="4" width="14" height="14" rx="2" stroke="white" strokeWidth="1.3" />
    </svg>
  ),
  inbox: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M3 14h4l1.5 2.5h3L13 14h4V5a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v9z" stroke="white" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M7 9h6M7 11.5h4" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  ),
  reqReq: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="7" r="3" stroke="white" strokeWidth="1.3" />
      <path d="M3 18c0-3.866 3.134-7 7-7s7 3.134 7 7" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M14 4l1.5 1.5L18 3" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  masterData: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <ellipse cx="10" cy="6" rx="6" ry="2.5" stroke="white" strokeWidth="1.3" />
      <path d="M4 6v4c0 1.38 2.686 2.5 6 2.5S16 11.38 16 10V6" stroke="white" strokeWidth="1.3" />
      <path d="M4 10v4c0 1.38 2.686 2.5 6 2.5S16 15.38 16 14v-4" stroke="white" strokeWidth="1.3" />
    </svg>
  ),
  review: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M4 5h12M4 9h8M4 13h6" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="15" cy="14" r="3" stroke="white" strokeWidth="1.3" />
      <path d="M17.5 16.5L19 18" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  ),
  myActions: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect x="3" y="4" width="14" height="14" rx="2" stroke="white" strokeWidth="1.3" />
      <path d="M7 4V2M13 4V2" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M3 9h14" stroke="white" strokeWidth="1.3" />
      <path d="M7 13l2 2 4-4" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  query: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="7" stroke="white" strokeWidth="1.3" />
      <path d="M10 14v-1" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M8 8.5c0-1.1.9-2 2-2s2 .9 2 2c0 .8-.5 1.5-1.2 1.8L10 10.8v.7" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  ),
  help: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M4 16V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v11l-3-2H5a1 1 0 0 1-1-1z" stroke="white" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M8 8.5c0-1.1.9-2 2-2s2 .9 2 2c0 .8-.5 1.5-1.2 1.8L10 10.8v.7" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M10 13.5v.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
};

/* ------------------------------------------------------------------ */
/*  Tile data                                                            */
/* ------------------------------------------------------------------ */

const tileGroups = [
  {
    groupTitle: "Authorization Requests",
    tiles: [
      {
        title: "Fund Center Auth Request",
        tileId: "F0025",
        icon: icons.fundAuth,
      },
      {
        title: "Fund Center Request Approval",
        tileId: "F0545",
        icon: icons.fundApproval,
      },
    ],
  },
  {
    groupTitle: "GRC Access Control Self Services",
    tiles: [
      {
        title: "GRC Approval Inbox",
        tileId: "F0544",
        count: 0,
        icon: icons.inbox,
      },
      {
        title: "Request Requisitioner Auth",
        tileId: "F0247",
        icon: icons.reqReq,
      },
    ],
  },
  {
    groupTitle: "MDG Master Data & Query Mgmt",
    tiles: [
      {
        title: "Master Data Management",
        tileId: "F0830",
        icon: icons.masterData,
      },
      {
        title: "Review MDG Requests",
        tileId: "F0247",
        icon: icons.review,
      },
      {
        title: "My Actions / Approvals",
        tileId: "F0284",
        count: 0,
        icon: icons.myActions,
      },
      {
        title: "Raise Query",
        tileId: "F0576",
        icon: icons.query,
      },
      {
        title: "R-Help",
        tileId: "F0251",
        icon: icons.help,
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Page Component                                                       */
/* ------------------------------------------------------------------ */

export default function FioriLaunchpad() {
  const [navOpen, setNavOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "linear-gradient(160deg, #0070F2 0%, #003B8E 100%)" }}
    >
      {/* Shell Bar */}
      <ShellBar
        onMenuToggle={() => setNavOpen((v) => !v)}
        editMode={editMode}
        onEditModeToggle={() => setEditMode((v) => !v)}
      />

      {/* Layout: side nav + content */}
      <div className="flex flex-1 relative">
        <SideNav open={navOpen} />

        {/* Main content */}
        <main
          className={`flex-1 min-h-[calc(100vh-3rem)] transition-all duration-300 overflow-y-auto ${navOpen ? "lg:ml-64" : "ml-0"}`}
        >
          {/* Edit mode banner */}
          {editMode && (
            <div className="bg-amber-400/90 text-amber-900 text-xs font-medium px-6 py-2 flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0">
                <path d="M8.5 2.5L11.5 5.5L4.5 12.5H1.5V9.5L8.5 2.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
              </svg>
              Edit mode active — drag tiles to rearrange, click pencil icons to configure
              <button
                className="ml-auto underline hover:no-underline"
                onClick={() => setEditMode(false)}
              >
                Done
              </button>
            </div>
          )}

          {/* Launchpad content */}
          <div className="px-6 py-6 max-w-screen-2xl">
            {/* Page title */}
            <div className="mb-6">
              <h1 className="text-white text-xl font-semibold">Home</h1>
              <p className="text-white/60 text-xs mt-0.5">KarmaDhara Enterprise Portal</p>
            </div>

            {/* Tile groups */}
            {tileGroups.map((group) => (
              <TileGroup
                key={group.groupTitle}
                groupTitle={group.groupTitle}
                tiles={group.tiles}
                editMode={editMode}
              />
            ))}
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="text-center py-3 text-white/30 text-xs border-t border-white/10">
        KarmaDhara Enterprise Portal &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
