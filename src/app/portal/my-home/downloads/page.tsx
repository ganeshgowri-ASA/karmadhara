"use client";

import { useState } from "react";
import { useToast } from "@/components/portal/Toast";

type Category = "Message" | "Notification" | "Document" | "Incident Tracker";

interface DownloadItem {
  name: string;
  size: string;
  category: Category;
  icon: string;
  filename: string;
}

const downloadItems: DownloadItem[] = [
  { name: "Notification Client", size: "610.5KB", category: "Notification", icon: "🔔", filename: "notification-client-v2.1.exe" },
  { name: "rSOS", size: "70KB", category: "Message", icon: "🆘", filename: "rsos-mobile-v1.0.apk" },
  { name: "ITCM Incident Tracker", size: "205KB", category: "Incident Tracker", icon: "📊", filename: "itcm-incident-tracker-v3.2.exe" },
  { name: "ITCML Incident Tracker-Manager", size: "242KB", category: "Incident Tracker", icon: "📋", filename: "itcml-tracker-manager-v3.2.exe" },
  { name: "RNM R-Delight", size: "407KB", category: "Document", icon: "📄", filename: "rnm-rdelight-v1.5.exe" },
  { name: "R-Delight Chat Bot", size: "398KB", category: "Message", icon: "💬", filename: "rdelight-chatbot-v2.0.exe" },
  { name: "P&C Mitr P&C Only", size: "354KB", category: "Document", icon: "📁", filename: "pc-mitr-pc-only-v1.2.exe" },
  { name: "BPC Chatbot", size: "353KB", category: "Message", icon: "🤖", filename: "bpc-chatbot-v1.8.exe" },
  { name: "P&C Mitr All", size: "354KB", category: "Document", icon: "📁", filename: "pc-mitr-all-v1.2.exe" },
  { name: "CR Approval Widget", size: "290KB", category: "Notification", icon: "✅", filename: "cr-approval-widget-v2.3.exe" },
  { name: "WeighBridge Interface", size: "4.0MB", category: "Document", icon: "⚖️", filename: "weighbridge-interface-v4.1.exe" },
  { name: "MDGBuddy", size: "260KB", category: "Document", icon: "🗄️", filename: "mdgbuddy-v1.1.exe" },
];

const categories: Category[] = ["Message", "Notification", "Document", "Incident Tracker"];

export default function DownloadsPage() {
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");
  const { addToast } = useToast();

  const filtered =
    activeCategory === "All"
      ? downloadItems
      : downloadItems.filter((d) => d.category === activeCategory);

  const handleDownload = (item: DownloadItem) => {
    // Create a mock download by generating a tiny blob
    const blob = new Blob(
      [`Mock download: ${item.name} (${item.size})\nGenerated at: ${new Date().toISOString()}`],
      { type: "application/octet-stream" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = item.filename;
    a.click();
    URL.revokeObjectURL(url);
    addToast(`Downloaded ${item.filename} successfully`, "success");
  };

  return (
    <div className="p-4 flex gap-4">
      {/* Left Nav */}
      <div className="w-44 flex-shrink-0">
        <div className="bg-white border border-gray-200 rounded shadow-sm">
          <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t">
            Categories
          </div>
          <div className="p-1">
            <button
              onClick={() => setActiveCategory("All")}
              className={`w-full text-left px-2 py-1.5 text-xs rounded ${activeCategory === "All" ? "bg-[#003399] text-white font-semibold" : "text-gray-700 hover:bg-gray-100"}`}
            >
              All Downloads
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`w-full text-left px-2 py-1.5 text-xs rounded ${activeCategory === cat ? "bg-[#003399] text-white font-semibold" : "text-gray-700 hover:bg-gray-100"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1">
        <div className="bg-white border border-gray-200 rounded shadow-sm">
          <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t flex items-center justify-between">
            <span>Download Center</span>
            <span className="text-blue-200 font-normal">{filtered.length} items</span>
          </div>
          <div className="p-2">
            {filtered.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between px-3 py-2 border-b border-gray-100 last:border-0 hover:bg-gray-50 group"
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">{item.icon}</span>
                  <div>
                    <div className="text-xs font-medium text-gray-800">{item.name}</div>
                    <div className="text-xs text-gray-400">{item.category} • {item.size}</div>
                  </div>
                </div>
                <button
                  onClick={() => handleDownload(item)}
                  className="px-3 py-1 bg-[#003399] text-white text-xs rounded hover:bg-[#0044CC] transition-colors opacity-0 group-hover:opacity-100"
                >
                  ↓ Download
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
