"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { logout, getUser } from "@/lib/auth";
import {
  primaryTabs,
  secondaryTabs,
  getPrimaryTabFromPath,
  type PrimaryTab,
} from "@/lib/navigation";

interface PortalShellProps {
  children: React.ReactNode;
}

export default function PortalShell({ children }: PortalShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [displayName, setDisplayName] = useState("User");
  const [showEmergency, setShowEmergency] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isFullScreen, setIsFullScreen] = useState(false);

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
      document.documentElement.requestFullscreen();
      setIsFullScreen(true);
    } else {
      document.exitFullscreen();
      setIsFullScreen(false);
    }
  };

  const emergencyData = [
    {
      dept: "SAP TechOps",
      morning: "Rajesh Kumar - 9876543210",
      evening: "Suresh Patel - 9876543211",
      night: "Ramesh Singh - 9876543212",
    },
    {
      dept: "PNC MM",
      morning: "Anita Sharma - 9876543213",
      evening: "Priya Verma - 9876543214",
      night: "Kavita Rao - 9876543215",
    },
    {
      dept: "FCA-AP",
      morning: "Vikram Nair - 9876543216",
      evening: "Arjun Menon - 9876543217",
      night: "Rohit Das - 9876543218",
    },
    {
      dept: "FCA-AR",
      morning: "Deepa Iyer - 9876543219",
      evening: "Sanjay Joshi - 9876543220",
      night: "Amit Gupta - 9876543221",
    },
    {
      dept: "Logistics",
      morning: "Ramesh Tiwari - 9876543222",
      evening: "Sunil Yadav - 9876543223",
      night: "Manoj Pandey - 9876543224",
    },
    {
      dept: "SD & RNM",
      morning: "Pooja Mishra - 9876543225",
      evening: "Neha Singh - 9876543226",
      night: "Riya Sharma - 9876543227",
    },
    {
      dept: "PPPI/EAM/QM/EHS",
      morning: "Ajay Kumar - 9876543228",
      evening: "Vijay Reddy - 9876543229",
      night: "Sanjay Chopra - 9876543230",
    },
    {
      dept: "Hydrocarbon-CRM",
      morning: "Rakesh Mehta - 9876543231",
      evening: "Dinesh Shah - 9876543232",
      night: "Girish Patel - 9876543233",
    },
  ];

  const activeSecondaryTabs = secondaryTabs[activePrimary];

  const getBreadcrumb = () => {
    const parts = ["KarmaDhara Portal"];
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
            <div className="w-10 h-10 bg-white rounded flex items-center justify-center">
              <span className="text-[#003399] font-bold text-xs leading-tight text-center">RIL</span>
            </div>
            <div>
              <div className="text-white font-bold text-sm leading-tight">KarmaDhara</div>
              <div className="text-blue-200 text-xs">Enterprise Portal</div>
            </div>
          </div>

          {/* Top Right Links */}
          <div className="flex items-center gap-1 text-xs text-blue-100">
            <span className="text-blue-200">Welcome, {displayName}</span>
            <span className="text-blue-400 mx-1">|</span>
            <Link href="/portal/my-home/approvals" className="hover:text-white hover:underline cursor-pointer">My Approvals</Link>
            <span className="text-blue-400 mx-1">|</span>
            <span className="hover:text-white hover:underline cursor-pointer">Server Selection</span>
            <span className="text-blue-400 mx-1">|</span>
            <span className="hover:text-white hover:underline cursor-pointer">ASK</span>
            <span className="text-blue-400 mx-1">|</span>
            <span className="hover:text-white hover:underline cursor-pointer">Sitemap</span>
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
            title="Back"
          >
            &#9664;
          </button>
          <div className="relative">
            <button
              onClick={() => setHistoryOpen(!historyOpen)}
              className="px-2 py-0.5 text-xs border border-gray-400 bg-white hover:bg-gray-50 rounded"
              title="History"
            >
              &#9660;
            </button>
            {historyOpen && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-gray-300 shadow-md z-50 min-w-48 rounded">
                {history.map((h, i) => (
                  <div
                    key={i}
                    onClick={() => {
                      setHistoryIndex(i);
                      setHistoryOpen(false);
                      router.push(h);
                    }}
                    className={`px-3 py-1 text-xs hover:bg-blue-50 cursor-pointer ${i === historyIndex ? "font-bold bg-blue-100" : ""}`}
                  >
                    {h}
                  </div>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={handleForward}
            disabled={historyIndex >= history.length - 1}
            className="px-2 py-0.5 text-xs border border-gray-400 bg-white hover:bg-gray-50 disabled:opacity-40 rounded"
            title="Forward"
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
            title="Full Screen"
          >
            {isFullScreen ? "⊡" : "⊞"} Full Screen
          </button>
          <button className="px-2 py-0.5 text-xs border border-gray-400 bg-white hover:bg-gray-50 rounded">
            Options &#9660;
          </button>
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

      {/* Emergency Contacts Modal */}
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
