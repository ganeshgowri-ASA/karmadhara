"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { logout, getUser } from "@/lib/auth";
import {
  primaryTabs,
  secondaryTabs,
  getPrimaryTabFromPath,
  type PrimaryTab,
} from "@/lib/navigation";
import {
  companyAbbreviation,
  logoUrl,
  portalName,
  portalSubtitle,
  welcomePrefix,
  defaultUserDisplayName,
  themeColors,
  emergencyContacts,
} from "@/config/portal-config";
import { useToast } from "@/components/portal/Toast";

interface PortalShellProps {
  children: React.ReactNode;
}

const serverList = [
  { name: "Development", url: "dev.portal.company.com", status: "Active", ping: "12ms" },
  { name: "QA / Testing", url: "qa.portal.company.com", status: "Active", ping: "18ms" },
  { name: "Production", url: "portal.company.com", status: "Active", ping: "8ms" },
];

const sitemapSections = [
  {
    section: "My Home",
    links: [
      { label: "Overview", href: "/portal/my-home/overview" },
      { label: "Download Center", href: "/portal/my-home/downloads" },
      { label: "My Approvals", href: "/portal/my-home/approvals" },
    ],
  },
  {
    section: "My Work",
    links: [
      { label: "Health & Safety", href: "/portal/my-work/health-safety" },
      { label: "Incident EWPL", href: "/portal/my-work/incident-ewpl" },
      { label: "Incident RP2", href: "/portal/my-work/incident-rp2" },
      { label: "3D Printing", href: "/portal/my-work/3d-printing" },
    ],
  },
  {
    section: "My EHS",
    links: [
      { label: "My Workitems", href: "/portal/my-ehs/workitems" },
      { label: "HITRA Dashboard", href: "/portal/my-ehs/hitra-dashboard" },
      { label: "MoC Dashboard", href: "/portal/my-ehs/moc-dashboard" },
      { label: "IM Dashboard", href: "/portal/my-ehs/im-dashboard" },
      { label: "Incident Reclassification", href: "/portal/my-ehs/incident-reclassification" },
      { label: "Internal LFI", href: "/portal/my-ehs/internal-lfi" },
      { label: "Location Maintenance", href: "/portal/my-ehs/location-maintenance" },
    ],
  },
  {
    section: "SAP Fiori",
    links: [{ label: "Fiori Launchpad", href: "/fiori" }],
  },
];

const optionsMenu = [
  { label: "Personalize", desc: "Customize your portal layout and widgets" },
  { label: "Theme", desc: "Switch between light and high-contrast themes" },
  { label: "Language", desc: "Change display language (English / हिन्दी / தமிழ்)" },
  { label: "Accessibility", desc: "Adjust font size and contrast settings" },
];

export default function PortalShell({ children }: PortalShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { addToast } = useToast();
  const [displayName, setDisplayName] = useState(defaultUserDisplayName);
  const [showEmergency, setShowEmergency] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isFullScreen, setIsFullScreen] = useState(false);

  // Header modal states
  const [showServerSelection, setShowServerSelection] = useState(false);
  const [selectedServer, setSelectedServer] = useState("Production");
  const [showAsk, setShowAsk] = useState(false);
  const [askQuery, setAskQuery] = useState("");
  const [showSitemap, setShowSitemap] = useState(false);

  // Options dropdown
  const [showOptions, setShowOptions] = useState(false);
  const optionsRef = useRef<HTMLDivElement>(null);

  const activePrimary: PrimaryTab = getPrimaryTabFromPath(pathname);

  useEffect(() => {
    const user = getUser();
    if (user) setDisplayName(user.displayName);
  }, []);

  useEffect(() => {
    setHistory((prev) => {
      if (prev[prev.length - 1] !== pathname) {
        const next = [...prev, pathname];
        setHistoryIndex(next.length - 1);
        return next;
      }
      return prev;
    });
  }, [pathname]);

  // Close Options dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (optionsRef.current && !optionsRef.current.contains(e.target as Node)) {
        setShowOptions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogoff = () => {
    logout();
    router.push("/login");
  };

  const handleBack = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      router.push(history[newIndex]);
    }
  };

  const handleForward = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      router.push(history[newIndex]);
    }
  };

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullScreen(true));
    } else {
      document.exitFullscreen().then(() => setIsFullScreen(false));
    }
  };

  const handleServerSwitch = (name: string) => {
    setSelectedServer(name);
    setShowServerSelection(false);
    addToast(`Switched to ${name} server`, "success");
  };

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (askQuery.trim()) {
      addToast(`Searching for: "${askQuery}"... Connecting to help system.`, "info");
      setAskQuery("");
      setShowAsk(false);
    }
  };

  const handleOptionClick = (label: string) => {
    setShowOptions(false);
    addToast(`${label} settings will be available in a future release.`, "info");
  };

  const emergencyData = emergencyContacts;
  const activeSecondaryTabs = secondaryTabs[activePrimary];

  const getBreadcrumb = () => {
    const parts = [`${portalName} Portal`];
    const tab = primaryTabs.find((t) => t.id === activePrimary);
    if (tab) parts.push(tab.label);
    const sec = activeSecondaryTabs.find((t) => t.href === pathname);
    if (sec) parts.push(sec.label);
    return parts;
  };

  return (
    <div className={`min-h-screen flex flex-col bg-gray-100 ${isFullScreen ? "fixed inset-0 z-50" : ""}`}>
      {/* Masthead */}
      <header className="bg-gradient-to-b from-[#003399] to-[#0044CC] text-white shadow-md">
        <div className="flex items-center justify-between px-3 py-1.5">
          {/* Logo + Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded flex items-center justify-center overflow-hidden">
              {logoUrl ? (
                <img src={logoUrl} alt={companyAbbreviation} className="w-full h-full object-contain" />
              ) : (
                <span className="font-bold text-xs leading-tight text-center" style={{ color: themeColors.primary }}>{companyAbbreviation}</span>
              )}
            </div>
            <div>
              <div className="text-white font-bold text-sm leading-tight">{portalName}</div>
              <div className="text-blue-200 text-xs">{portalSubtitle}</div>
            </div>
          </div>

          {/* Top Right Links */}
          <div className="flex items-center gap-1 text-xs text-blue-100">
            <span className="text-blue-200">{welcomePrefix} {displayName}</span>
            <span className="text-blue-400 mx-1">|</span>
            <Link href="/portal/my-home/approvals" className="hover:text-white hover:underline cursor-pointer">My Approvals</Link>
            <span className="text-blue-400 mx-1">|</span>
            <button
              onClick={() => setShowServerSelection(true)}
              className="hover:text-white hover:underline cursor-pointer bg-transparent border-0 text-blue-100 text-xs"
            >
              Server Selection
            </button>
            <span className="text-blue-400 mx-1">|</span>
            <button
              onClick={() => setShowAsk(true)}
              className="hover:text-white hover:underline cursor-pointer bg-transparent border-0 text-blue-100 text-xs"
            >
              ASK
            </button>
            <span className="text-blue-400 mx-1">|</span>
            <button
              onClick={() => setShowSitemap(true)}
              className="hover:text-white hover:underline cursor-pointer bg-transparent border-0 text-blue-100 text-xs"
            >
              Sitemap
            </button>
            <span className="text-blue-400 mx-1">|</span>
            <button onClick={handleLogoff} className="hover:text-white hover:underline cursor-pointer bg-transparent border-0 text-blue-100 text-xs">Logoff</button>
          </div>
        </div>

        {/* Primary Nav Tabs */}
        <div className="flex items-center px-3 pt-1 border-t border-blue-700">
          {primaryTabs.map((tab) => (
            <Link
              key={tab.id}
              href={secondaryTabs[tab.id][0].href}
              className={`portal-nav-tab ${activePrimary === tab.id ? "active" : ""}`}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </header>

      {/* Secondary Nav Bar */}
      <div className="bg-[#E8EEF8] border-b border-gray-300 px-3 py-1 flex items-center justify-between">
        <div className="flex items-center gap-1">
          {/* History Nav */}
          <button
            onClick={handleBack}
            disabled={historyIndex <= 0}
            className="px-2 py-0.5 text-xs border border-gray-400 bg-white hover:bg-gray-50 disabled:opacity-40 rounded"
            title="Go Back"
          >
            &#9664;
          </button>
          <div className="relative">
            <button
              onClick={() => setHistoryOpen(!historyOpen)}
              className="px-2 py-0.5 text-xs border border-gray-400 bg-white hover:bg-gray-50 rounded"
              title="Recently Visited Pages"
            >
              &#9660;
            </button>
            {historyOpen && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 shadow-md z-50 min-w-56 rounded">
                <div className="px-3 py-1.5 text-xs font-semibold text-gray-500 border-b border-gray-100 bg-gray-50">
                  Recently Visited
                </div>
                {history.length === 0 ? (
                  <div className="px-3 py-2 text-xs text-gray-400">No history yet</div>
                ) : (
                  history.map((h, i) => (
                    <div
                      key={i}
                      onClick={() => {
                        setHistoryIndex(i);
                        setHistoryOpen(false);
                        router.push(h);
                      }}
                      className={`px-3 py-1.5 text-xs hover:bg-blue-50 cursor-pointer flex items-center gap-2 ${i === historyIndex ? "font-bold bg-blue-50 text-[#003399]" : "text-gray-700"}`}
                    >
                      {i === historyIndex && <span className="text-[#003399]">&#9658;</span>}
                      <span className={i === historyIndex ? "" : "pl-3"}>{h}</span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
          <button
            onClick={handleForward}
            disabled={historyIndex >= history.length - 1}
            className="px-2 py-0.5 text-xs border border-gray-400 bg-white hover:bg-gray-50 disabled:opacity-40 rounded"
            title="Go Forward"
          >
            &#9654;
          </button>

          <span className="mx-2 text-gray-300">|</span>

          {/* Secondary Tabs */}
          {activeSecondaryTabs.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              className={`portal-secondary-tab rounded ${pathname === tab.href ? "active bg-white border border-[#003399] text-[#003399] font-semibold" : "text-gray-700 hover:bg-gray-100"}`}
            >
              {tab.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={toggleFullScreen}
            className="px-2 py-0.5 text-xs border border-gray-400 bg-white hover:bg-gray-50 rounded"
            title={isFullScreen ? "Exit Full Screen" : "Enter Full Screen"}
          >
            {isFullScreen ? "⊡" : "⊞"} Full Screen
          </button>
          <div className="relative" ref={optionsRef}>
            <button
              onClick={() => setShowOptions(!showOptions)}
              className="px-2 py-0.5 text-xs border border-gray-400 bg-white hover:bg-gray-50 rounded"
            >
              Options &#9660;
            </button>
            {showOptions && (
              <div className="absolute top-full right-0 mt-1 bg-white border border-gray-300 shadow-md z-50 w-56 rounded">
                <div className="px-3 py-1.5 text-xs font-semibold text-gray-500 border-b border-gray-100 bg-gray-50">
                  Portal Options
                </div>
                {optionsMenu.map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => handleOptionClick(opt.label)}
                    className="w-full text-left px-3 py-2 hover:bg-blue-50 border-b border-gray-50 last:border-0"
                  >
                    <div className="text-xs font-medium text-gray-800">{opt.label}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{opt.desc}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200 px-3 py-1 text-xs text-gray-500 flex items-center gap-1">
        {getBreadcrumb().map((part, i, arr) => (
          <React.Fragment key={i}>
            <span className={i === arr.length - 1 ? "text-gray-800 font-medium" : ""}>{part}</span>
            {i < arr.length - 1 && <span>&gt;</span>}
          </React.Fragment>
        ))}
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>

      {/* ─── Server Selection Modal ─── */}
      {showServerSelection && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded shadow-xl w-full max-w-md">
            <div className="flex justify-between items-center p-3 bg-[#003399] text-white rounded-t">
              <h3 className="font-bold text-sm">Server Selection</h3>
              <button onClick={() => setShowServerSelection(false)} className="text-white hover:text-gray-200 text-lg leading-none">✕</button>
            </div>
            <div className="p-4 space-y-2">
              <p className="text-xs text-gray-500 mb-3">Select the server environment to connect to:</p>
              {serverList.map((srv) => (
                <button
                  key={srv.name}
                  onClick={() => handleServerSwitch(srv.name)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded border text-xs transition-colors ${
                    selectedServer === srv.name
                      ? "border-[#003399] bg-blue-50 text-[#003399]"
                      : "border-gray-200 hover:border-[#003399] hover:bg-blue-50 text-gray-700"
                  }`}
                >
                  <div className="text-left">
                    <div className="font-semibold">{srv.name}</div>
                    <div className="text-gray-400 text-xs">{srv.url}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-green-600 font-medium">{srv.status}</div>
                    <div className="text-gray-400">{srv.ping}</div>
                  </div>
                  {selectedServer === srv.name && (
                    <span className="ml-2 text-[#003399] font-bold">&#10003;</span>
                  )}
                </button>
              ))}
            </div>
            <div className="px-4 pb-4 flex justify-end">
              <button
                onClick={() => setShowServerSelection(false)}
                className="px-4 py-1.5 text-xs border border-gray-300 rounded hover:bg-gray-50 text-gray-600"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── ASK Modal ─── */}
      {showAsk && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded shadow-xl w-full max-w-lg">
            <div className="flex justify-between items-center p-3 bg-[#003399] text-white rounded-t">
              <h3 className="font-bold text-sm">ASK — Search & Help</h3>
              <button onClick={() => setShowAsk(false)} className="text-white hover:text-gray-200 text-lg leading-none">✕</button>
            </div>
            <div className="p-4">
              <form onSubmit={handleAskSubmit} className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={askQuery}
                  onChange={(e) => setAskQuery(e.target.value)}
                  placeholder="Search portal, help articles, FAQs..."
                  className="flex-1 border border-gray-300 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-[#003399]"
                  autoFocus
                />
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#003399] text-white text-xs rounded hover:bg-[#0044CC]"
                >
                  Search
                </button>
              </form>
              <div className="space-y-1">
                <div className="text-xs font-semibold text-gray-500 mb-2">Quick Help Topics</div>
                {[
                  "How to report a safety incident",
                  "How to raise a service request",
                  "How to access SAP Fiori",
                  "How to download portal applications",
                  "How to view my approvals",
                  "Contact IT Support",
                ].map((topic) => (
                  <button
                    key={topic}
                    onClick={() => {
                      addToast(`Opening help article: "${topic}"`, "info");
                      setShowAsk(false);
                    }}
                    className="w-full text-left px-3 py-1.5 text-xs text-[#003399] hover:bg-blue-50 rounded border-b border-gray-50 last:border-0"
                  >
                    &#9656; {topic}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── Sitemap Modal ─── */}
      {showSitemap && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded shadow-xl w-full max-w-2xl max-h-[80vh] overflow-auto">
            <div className="flex justify-between items-center p-3 bg-[#003399] text-white rounded-t sticky top-0">
              <h3 className="font-bold text-sm">Portal Sitemap</h3>
              <button onClick={() => setShowSitemap(false)} className="text-white hover:text-gray-200 text-lg leading-none">✕</button>
            </div>
            <div className="p-4 grid grid-cols-2 gap-4">
              {sitemapSections.map((section) => (
                <div key={section.section} className="border border-gray-200 rounded">
                  <div className="bg-blue-50 border-b border-gray-200 px-3 py-1.5 text-xs font-bold text-[#003399]">
                    {section.section}
                  </div>
                  <div className="p-2 space-y-0.5">
                    {section.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setShowSitemap(false)}
                        className={`block px-2 py-1 text-xs rounded hover:bg-blue-50 hover:text-[#003399] ${
                          pathname === link.href
                            ? "text-[#003399] font-semibold bg-blue-50"
                            : "text-gray-700"
                        }`}
                      >
                        {pathname === link.href ? "\u25B6 " : "\u25B8 "}{link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ─── Emergency Contacts Modal ─── */}
      {showEmergency && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded shadow-xl max-w-4xl w-full max-h-[80vh] overflow-auto">
            <div className="flex justify-between items-center p-3 bg-[#003399] text-white rounded-t">
              <h3 className="font-bold text-sm">Emergency Contact Details - Shift Rotation</h3>
              <button onClick={() => setShowEmergency(false)} className="text-white hover:text-gray-200 text-lg">✕</button>
            </div>
            <div className="p-3 overflow-x-auto">
              <table className="text-xs w-full border-collapse">
                <thead>
                  <tr className="bg-[#003399] text-white">
                    <th className="border border-gray-300 px-2 py-1 text-left">Department</th>
                    <th className="border border-gray-300 px-2 py-1">Morning (8AM-3PM)</th>
                    <th className="border border-gray-300 px-2 py-1">Evening (3PM-10PM)</th>
                    <th className="border border-gray-300 px-2 py-1">Night (10PM-8AM)</th>
                  </tr>
                </thead>
                <tbody>
                  {emergencyData.map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="border border-gray-300 px-2 py-1 font-medium">{row.dept}</td>
                      <td className="border border-gray-300 px-2 py-1">{row.morning}</td>
                      <td className="border border-gray-300 px-2 py-1">{row.evening}</td>
                      <td className="border border-gray-300 px-2 py-1">{row.night}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
