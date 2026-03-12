"use client";

import { useState, useMemo } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type Category = "All" | "Message" | "Notification" | "Document" | "Incident Tracker";

interface DownloadItem {
  id: number;
  name: string;
  description: string;
  fileSize: string;
  fileSizeBytes: number;
  category: Category;
  icon: string;
  iconBg: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const DOWNLOAD_ITEMS: DownloadItem[] = [
  {
    id: 1,
    name: "Notification Client",
    description: "Real-time push notification client for enterprise alerts and updates.",
    fileSize: "610.5 KB",
    fileSizeBytes: 625152,
    category: "Notification",
    icon: "🔔",
    iconBg: "bg-blue-100",
  },
  {
    id: 2,
    name: "rSOS",
    description: "Remote SOS emergency response and safety management application.",
    fileSize: "70 KB",
    fileSizeBytes: 71680,
    category: "Message",
    icon: "🆘",
    iconBg: "bg-red-100",
  },
  {
    id: 3,
    name: "ITCM Incident Tracker",
    description: "IT Change Management module for tracking and resolving incidents.",
    fileSize: "205 KB",
    fileSizeBytes: 209920,
    category: "Incident Tracker",
    icon: "📋",
    iconBg: "bg-orange-100",
  },
  {
    id: 4,
    name: "ITCML Incident Tracker-Manager",
    description: "Advanced incident tracker with manager dashboard and workflow tools.",
    fileSize: "242 KB",
    fileSizeBytes: 247808,
    category: "Incident Tracker",
    icon: "🗂️",
    iconBg: "bg-orange-100",
  },
  {
    id: 5,
    name: "RNM R-Delight",
    description: "R-Delight network management client for real-time monitoring.",
    fileSize: "407 KB",
    fileSizeBytes: 416768,
    category: "Message",
    icon: "📡",
    iconBg: "bg-purple-100",
  },
  {
    id: 6,
    name: "R-Delight Chat Bot",
    description: "Conversational chatbot companion for the R-Delight platform.",
    fileSize: "398 KB",
    fileSizeBytes: 407552,
    category: "Message",
    icon: "💬",
    iconBg: "bg-indigo-100",
  },
  {
    id: 7,
    name: "P&C Mitr P&C Only",
    description: "Property & Casualty Mitr client — P&C modules only edition.",
    fileSize: "354 KB",
    fileSizeBytes: 362496,
    category: "Document",
    icon: "📄",
    iconBg: "bg-green-100",
  },
  {
    id: 8,
    name: "BPC Chatbot",
    description: "Business Process Control intelligent chatbot for workflow queries.",
    fileSize: "353 KB",
    fileSizeBytes: 361472,
    category: "Message",
    icon: "🤖",
    iconBg: "bg-cyan-100",
  },
  {
    id: 9,
    name: "P&C Mitr All",
    description: "Property & Casualty Mitr full-suite client with all modules enabled.",
    fileSize: "354 KB",
    fileSizeBytes: 362496,
    category: "Document",
    icon: "📦",
    iconBg: "bg-green-100",
  },
  {
    id: 10,
    name: "CR Approval Widget",
    description: "Change Request approval widget for embedded portal integration.",
    fileSize: "290 KB",
    fileSizeBytes: 296960,
    category: "Document",
    icon: "✅",
    iconBg: "bg-teal-100",
  },
  {
    id: 11,
    name: "WeighBridge Interface",
    description: "Industrial weigh-bridge data capture and reporting interface.",
    fileSize: "4.0 MB",
    fileSizeBytes: 4194304,
    category: "Document",
    icon: "⚖️",
    iconBg: "bg-yellow-100",
  },
  {
    id: 12,
    name: "MDGBuddy",
    description: "Master Data Governance companion app for data quality management.",
    fileSize: "260 KB",
    fileSizeBytes: 266240,
    category: "Document",
    icon: "🗄️",
    iconBg: "bg-slate-100",
  },
];

const CATEGORIES: { name: Category; icon: string; badge?: number }[] = [
  { name: "All", icon: "⊞" },
  { name: "Message", icon: "✉️" },
  { name: "Notification", icon: "🔔", badge: 61 },
  { name: "Document", icon: "📄" },
  { name: "Incident Tracker", icon: "🚨", badge: 2 },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function DownloadIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-4 w-4 mr-1.5"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-4 w-4 text-gray-400"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z"
      />
    </svg>
  );
}

function ItemCard({ item }: { item: DownloadItem }) {
  const [downloaded, setDownloaded] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 flex items-start gap-4 hover:shadow-md hover:border-blue-200 transition-all duration-200 group">
      {/* Icon */}
      <div
        className={`${item.iconBg} w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0`}
      >
        {item.icon}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-gray-900 text-sm leading-tight group-hover:text-blue-700 transition-colors">
          {item.name}
        </h3>
        <p className="text-xs text-gray-500 mt-1 leading-relaxed line-clamp-2">
          {item.description}
        </p>
        <div className="flex items-center gap-2 mt-2">
          <span className="inline-flex items-center gap-1 text-xs text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            {item.fileSize}
          </span>
          <span className="text-xs text-gray-300 bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100">
            {item.category}
          </span>
        </div>
      </div>

      {/* Download button */}
      <button
        onClick={() => setDownloaded(true)}
        className={`flex-shrink-0 flex items-center text-xs font-medium px-3 py-2 rounded-lg transition-all duration-200 ${
          downloaded
            ? "bg-green-50 text-green-700 border border-green-200"
            : "bg-blue-600 text-white hover:bg-blue-700 active:scale-95 shadow-sm shadow-blue-200"
        }`}
      >
        {downloaded ? (
          <>
            <svg className="h-4 w-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Done
          </>
        ) : (
          <>
            <DownloadIcon />
            Download
          </>
        )}
      </button>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function DownloadCenterPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    return DOWNLOAD_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesSearch =
        searchQuery === "" ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top navigation bar */}
      <header className="bg-blue-700 text-white px-6 py-3 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <span className="text-blue-700 font-bold text-sm">K</span>
          </div>
          <span className="font-semibold text-lg tracking-tight">KarmaDhara</span>
          <span className="text-blue-300 text-sm hidden sm:inline">Enterprise Portal</span>
        </div>
        <nav className="flex items-center gap-1 text-sm">
          <span className="text-blue-200 px-2">Portal</span>
          <span className="text-blue-400">›</span>
          <span className="text-blue-200 px-2">Home</span>
          <span className="text-blue-400">›</span>
          <span className="text-white font-medium px-2">Downloads</span>
        </nav>
        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-sm font-medium border border-blue-500">
          U
        </div>
      </header>

      <div className="flex h-[calc(100vh-52px)]">
        {/* ── Sidebar ─────────────────────────────────────────────────── */}
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col flex-shrink-0 overflow-y-auto">
          <div className="px-4 pt-5 pb-3">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
              Categories
            </p>
          </div>

          <nav className="flex flex-col px-3 gap-0.5">
            {CATEGORIES.map(({ name, icon, badge }) => {
              const isActive = activeCategory === name;
              const count =
                name === "All"
                  ? DOWNLOAD_ITEMS.length
                  : DOWNLOAD_ITEMS.filter((i) => i.category === name).length;

              return (
                <button
                  key={name}
                  onClick={() => setActiveCategory(name)}
                  className={`flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm transition-all duration-150 ${
                    isActive
                      ? "bg-blue-50 text-blue-700 font-semibold"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="text-base w-5 text-center">{icon}</span>
                    <span>{name}</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    {badge !== undefined && (
                      <span className="bg-blue-600 text-white text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center leading-none">
                        {badge}
                      </span>
                    )}
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded-full ${
                        isActive
                          ? "bg-blue-100 text-blue-600"
                          : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Sidebar footer */}
          <div className="mt-auto px-4 py-4 border-t border-gray-100">
            <div className="bg-blue-50 rounded-lg p-3 text-xs text-blue-600">
              <p className="font-semibold">Need help?</p>
              <p className="text-blue-500 mt-0.5">Contact IT support for installation assistance.</p>
            </div>
          </div>
        </aside>

        {/* ── Main Content ─────────────────────────────────────────────── */}
        <main className="flex-1 overflow-y-auto px-6 py-5">
          {/* Page header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Download Center</h1>
              <p className="text-sm text-gray-500 mt-0.5">
                {activeCategory === "All" ? "All applications" : activeCategory} —{" "}
                <span className="font-medium text-gray-700">{filteredItems.length}</span> item
                {filteredItems.length !== 1 ? "s" : ""}
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-72">
              <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <SearchIcon />
              </span>
              <input
                type="text"
                placeholder="Search applications..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent placeholder-gray-400 text-gray-900"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Category pills (mobile-friendly overflow) */}
          <div className="flex gap-2 mb-5 overflow-x-auto pb-1 scrollbar-hide">
            {CATEGORIES.map(({ name, badge }) => (
              <button
                key={name}
                onClick={() => setActiveCategory(name)}
                className={`flex-shrink-0 flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border transition-all duration-150 ${
                  activeCategory === name
                    ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                    : "bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:text-blue-600"
                }`}
              >
                {name}
                {badge !== undefined && (
                  <span
                    className={`text-xs px-1 rounded-full font-bold ${
                      activeCategory === name
                        ? "bg-blue-500 text-white"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Items grid */}
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 gap-4">
              {filteredItems.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-3xl mb-4">
                🔍
              </div>
              <h3 className="text-base font-semibold text-gray-700">No results found</h3>
              <p className="text-sm text-gray-400 mt-1">
                Try adjusting your search or selecting a different category.
              </p>
              <button
                onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
                className="mt-4 text-sm text-blue-600 hover:underline font-medium"
              >
                Clear filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
