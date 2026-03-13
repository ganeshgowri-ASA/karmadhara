"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import QRPlaceholder from "@/components/jms/QRPlaceholder";

const jmsTabs = [
  { label: "Dashboard", href: "/portal/jms-tracker/dashboard" },
  { label: "Level Wise Tracker", href: "/portal/jms-tracker/level-tracker" },
  { label: "Detailed View", href: "/portal/jms-tracker/detailed-view" },
  { label: "A1 Report", href: "/portal/jms-tracker/a1-report" },
  { label: "A2 Report", href: "/portal/jms-tracker/a2-report" },
  { label: "QSD Report", href: "/portal/jms-tracker/qsd-report" },
  { label: "Invoice Report", href: "/portal/jms-tracker/invoice-report" },
  { label: "Scroll Status", href: "/portal/jms-tracker/scroll-status" },
];

export default function JMSTrackerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* JMS Tracker Header */}
      <div className="bg-[#003399] text-white px-4 py-2 flex items-center justify-between">
        <div>
          <h1 className="text-sm font-bold tracking-wide">JMS TRACKER DASHBOARD</h1>
          <p className="text-blue-200 text-xs">Joint Measurement Sheet Approval Workflow</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-xs text-blue-200 text-right">
            <div>Data as of: <span className="text-white font-medium">13 Mar 2026</span></div>
            <div>Source: Measurement Sheet System</div>
          </div>
          <QRPlaceholder label="JMS Portal" />
        </div>
      </div>

      {/* JMS Tab Navigation (Power BI style) */}
      <div className="bg-[#C4A265] flex items-end px-2 pt-1 gap-0.5 overflow-x-auto">
        {jmsTabs.map((tab) => {
          const isActive = pathname === tab.href || pathname.startsWith(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`px-4 py-1.5 text-xs font-medium whitespace-nowrap rounded-t transition-colors ${
                isActive
                  ? "bg-white text-[#003399] border-t border-x border-gray-200 shadow-sm"
                  : "bg-[#b89455] text-white hover:bg-[#a8823d] hover:text-white"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      {/* Page Content */}
      <div className="flex-1 overflow-auto">
        {children}
      </div>
    </div>
  );
}
