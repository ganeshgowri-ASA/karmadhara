"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getUser, logout, isAuthenticated } from "@/lib/auth";
import {
  companyAbbreviation,
  logoUrl,
  defaultUserDisplayName,
} from "@/config/portal-config";

interface Tile {
  id: string;
  title: string;
  appId: string;
  icon: string;
  count?: number;
  group: string;
}

interface TileGroup {
  id: string;
  title: string;
  tiles: Tile[];
}

const tileGroups: TileGroup[] = [
  {
    id: "auth-requests",
    title: "Authorization Requests",
    tiles: [
      { id: "F0025", title: "Fund Center Authorization Request", appId: "F0025", icon: "💼", group: "auth-requests" },
      { id: "F0545", title: "Fund Center Request Approval", appId: "F0545", icon: "✅", group: "auth-requests" },
    ],
  },
  {
    id: "grc",
    title: "GRC Access Control Self Services",
    tiles: [
      { id: "F0544", title: "GRC Approval Inbox New", appId: "F0544", icon: "📥", count: 0, group: "grc" },
      { id: "F0247", title: "Request Requisitioner Authorization", appId: "F0247", icon: "🔑", group: "grc" },
    ],
  },
  {
    id: "mdg",
    title: "MDG Master Data & Query Management",
    tiles: [
      { id: "F0830", title: "Master Data Management", appId: "F0830", icon: "🗄️", group: "mdg" },
      { id: "F0247b", title: "Review MDG Requests/Queries", appId: "F0247", icon: "🔍", group: "mdg" },
      { id: "F0284", title: "My Actions/Approvals", appId: "F0284", icon: "📋", count: 0, group: "mdg" },
      { id: "F0576", title: "Master Data Raise a Query", appId: "F0576", icon: "❓", group: "mdg" },
      { id: "F0251", title: "R-Help", appId: "F0251", icon: "🆘", group: "mdg" },
    ],
  },
];

export default function FioriPage() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState(defaultUserDisplayName);
  const [sideNavOpen, setSideNavOpen] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeGroup, setActiveGroup] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace("/login");
      return;
    }
    const user = getUser();
    if (user) setDisplayName(user.displayName);
  }, [router]);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const allTiles = tileGroups.flatMap((g) => g.tiles);
  const filteredTiles = searchQuery
    ? allTiles.filter((t) => t.title.toLowerCase().includes(searchQuery.toLowerCase()) || t.appId.toLowerCase().includes(searchQuery.toLowerCase()))
    : null;

  const displayedGroups = activeGroup
    ? tileGroups.filter((g) => g.id === activeGroup)
    : tileGroups;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "linear-gradient(135deg, #0070F2 0%, #003B8E 100%)" }}>
      {/* Shell Bar */}
      <header className="h-12 bg-[#003B8E] border-b border-[#00277A] flex items-center px-3 gap-2 shadow-md flex-shrink-0">
        {/* Hamburger */}
        <button
          onClick={() => setSideNavOpen(!sideNavOpen)}
          className="w-8 h-8 flex flex-col items-center justify-center gap-1 hover:bg-[#00277A] rounded"
        >
          <span className="w-4 h-0.5 bg-white block" />
          <span className="w-4 h-0.5 bg-white block" />
          <span className="w-4 h-0.5 bg-white block" />
        </button>

        {/* Logo */}
        <div className="flex items-center gap-2 mr-4">
          <div className="w-7 h-7 bg-white rounded flex items-center justify-center overflow-hidden">
            {logoUrl ? (
              <img src={logoUrl} alt={companyAbbreviation} className="w-full h-full object-contain" />
            ) : (
              <span className="text-[#003B8E] font-bold text-xs">{companyAbbreviation}</span>
            )}
          </div>
          <span className="text-white font-medium text-sm">SAP Fiori Launchpad</span>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-md">
          {searchOpen ? (
            <div className="flex items-center gap-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search apps..."
                autoFocus
                className="flex-1 px-3 py-1 text-sm bg-[#00277A] text-white placeholder-blue-300 rounded border border-blue-400 focus:outline-none focus:border-blue-200"
              />
              <button onClick={() => { setSearchOpen(false); setSearchQuery(""); }} className="text-white hover:text-gray-200 text-xs">✕</button>
            </div>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className="text-blue-200 hover:text-white flex items-center gap-1 text-xs"
            >
              🔍 Search
            </button>
          )}
        </div>

        {/* Right Actions */}
        <div className="ml-auto flex items-center gap-2">
          {/* Back to Portal */}
          <button
            onClick={() => router.push("/portal/my-home/overview")}
            className="text-xs text-blue-200 hover:text-white px-2 py-1 rounded hover:bg-[#00277A]"
          >
            ← Portal
          </button>

          {/* Edit mode toggle */}
          <button
            onClick={() => setEditMode(!editMode)}
            title={editMode ? "Exit Edit Mode" : "Edit Home Page"}
            className={`w-8 h-8 flex items-center justify-center rounded text-sm ${editMode ? "bg-white text-[#003B8E]" : "hover:bg-[#00277A] text-white"}`}
          >
            ✎
          </button>

          {/* User Avatar */}
          <div className="relative">
            <button
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              className="w-8 h-8 bg-[#0070F2] rounded-full flex items-center justify-center text-white text-xs font-bold hover:bg-[#005ED4]"
            >
              {displayName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
            </button>
            {userMenuOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white rounded shadow-xl z-50 min-w-48 overflow-hidden">
                <div className="px-3 py-2 bg-gray-50 border-b border-gray-100">
                  <div className="text-xs font-semibold text-gray-800">{displayName}</div>
                  <div className="text-xs text-gray-400">SAP User</div>
                </div>
                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-blue-50 flex items-center gap-2">
                  ⚙️ Personalize Home Page
                </button>
                <button className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-blue-50 flex items-center gap-2">
                  👤 User Preferences
                </button>
                <div className="border-t border-gray-100" />
                <button onClick={handleLogout} className="w-full text-left px-3 py-2 text-xs text-red-600 hover:bg-red-50 flex items-center gap-2">
                  🚪 Log Out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Side Navigation */}
        {sideNavOpen && (
          <aside className="w-56 bg-[#002060] border-r border-[#00277A] flex flex-col flex-shrink-0 overflow-y-auto">
            <div className="px-3 py-2 text-xs text-blue-400 uppercase tracking-wide font-semibold border-b border-[#00277A]">
              Tile Groups
            </div>
            {tileGroups.map((group) => (
              <button
                key={group.id}
                onClick={() => setActiveGroup(activeGroup === group.id ? null : group.id)}
                className={`w-full text-left px-3 py-2.5 text-xs border-b border-[#001848] transition-colors ${activeGroup === group.id ? "bg-[#0070F2] text-white" : "text-blue-200 hover:bg-[#003080] hover:text-white"}`}
              >
                {group.title}
              </button>
            ))}
            <div className="mt-auto border-t border-[#00277A] p-2">
              <button className="w-full text-left px-2 py-2 text-xs text-blue-300 hover:text-white hover:bg-[#003080] rounded flex items-center gap-1.5">
                📦 Tile Catalog
              </button>
            </div>
          </aside>
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-4">
          {editMode && (
            <div className="mb-3 bg-[#0070F2]/20 border border-[#0070F2]/40 text-white text-xs px-3 py-2 rounded flex items-center justify-between">
              <span>✎ Edit Mode - Drag tiles to rearrange. Click ✕ on tiles to remove.</span>
              <button onClick={() => setEditMode(false)} className="text-blue-200 hover:text-white">Done</button>
            </div>
          )}

          {/* Search Results */}
          {searchQuery && filteredTiles && (
            <div className="mb-4">
              <div className="text-white text-xs font-semibold mb-2">
                Search results for &quot;{searchQuery}&quot; ({filteredTiles.length})
              </div>
              <div className="flex flex-wrap gap-3">
                {filteredTiles.map((tile) => (
                  <FioriTile key={tile.id} tile={tile} editMode={editMode} />
                ))}
              </div>
            </div>
          )}

          {/* Tile Groups */}
          {!searchQuery && displayedGroups.map((group) => (
            <div key={group.id} className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <h2 className="text-white font-semibold text-sm">{group.title}</h2>
                <div className="flex-1 h-px bg-white/20" />
                <span className="text-blue-300 text-xs">{group.tiles.length} apps</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {group.tiles.map((tile) => (
                  <FioriTile key={tile.id} tile={tile} editMode={editMode} />
                ))}
              </div>
            </div>
          ))}
        </main>
      </div>

      {/* Click outside to close user menu */}
      {userMenuOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)} />
      )}
    </div>
  );
}

function FioriTile({ tile, editMode }: { tile: Tile; editMode: boolean }) {
  return (
    <div
      className={`relative bg-white rounded shadow-md hover:shadow-lg cursor-pointer transition-all group w-32 ${editMode ? "ring-2 ring-blue-300 ring-dashed" : ""}`}
      style={{ minHeight: "80px" }}
    >
      {editMode && (
        <button className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white rounded-full text-xs flex items-center justify-center z-10 hover:bg-red-600">
          ✕
        </button>
      )}
      <div className="p-3 flex flex-col items-center justify-center text-center h-full">
        <div className="text-2xl mb-1">{tile.icon}</div>
        <div className="text-xs font-medium text-gray-800 leading-tight">{tile.title}</div>
        {tile.count !== undefined && (
          <div className="mt-1.5 px-2 py-0.5 bg-[#0070F2] text-white text-xs rounded-full font-bold">
            {tile.count}
          </div>
        )}
        <div className="text-gray-400 text-xs mt-1">{tile.appId}</div>
      </div>
    </div>
  );
}
