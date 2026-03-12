"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    label: "My Workitems",
    href: "/portal/ehs/my-workitems",
    icon: "📋",
  },
  {
    label: "IM Dashboard",
    href: "/portal/ehs/im-dashboard",
    icon: "📊",
    description: "Incident Management",
  },
  {
    label: "MoC Dashboard",
    href: "/portal/ehs/moc-dashboard",
    icon: "🔄",
    description: "Management of Change",
  },
  {
    label: "HITRA Dashboard",
    href: "/portal/ehs/hitra-dashboard",
    icon: "⚠️",
    description: "Hazard Identification & Risk Assessment",
  },
  {
    label: "Location Maintenance",
    href: "/portal/ehs/location-maintenance",
    icon: "📍",
  },
  {
    label: "Incident Reclassification",
    href: "/portal/ehs/incident-reclassification",
    icon: "🔁",
  },
  {
    label: "Internal LFI",
    href: "/portal/ehs/internal-lfi",
    icon: "📚",
    description: "Learning From Incidents",
  },
];

export default function EHSSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-200 shadow-sm flex-shrink-0">
      <div className="p-4 bg-[#003366] text-white">
        <div className="text-xs uppercase tracking-widest text-blue-300 mb-1">Module</div>
        <div className="font-bold text-lg">My EHS</div>
        <div className="text-blue-300 text-xs mt-0.5">Environment, Health & Safety</div>
      </div>
      <nav className="py-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-start gap-3 px-4 py-3 text-sm transition-colors border-l-4 ${
                isActive
                  ? "bg-blue-50 border-[#003366] text-[#003366] font-semibold"
                  : "border-transparent text-gray-600 hover:bg-gray-50 hover:text-[#003366] hover:border-blue-300"
              }`}
            >
              <span className="text-base mt-0.5">{item.icon}</span>
              <div>
                <div className={isActive ? "text-[#003366]" : "text-gray-700"}>{item.label}</div>
                {item.description && (
                  <div className="text-xs text-gray-400 mt-0.5">{item.description}</div>
                )}
              </div>
            </Link>
          );
        })}
      </nav>
      <div className="mt-4 mx-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
        <div className="text-xs font-semibold text-[#003366] mb-1">Support</div>
        <div className="text-xs text-gray-500">EHS Help Desk: ext. 4500</div>
        <div className="text-xs text-gray-500">ehs-support@company.com</div>
      </div>
    </aside>
  );
}
