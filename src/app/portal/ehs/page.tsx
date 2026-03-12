import Link from "next/link";

const modules = [
  {
    title: "My Workitems",
    href: "/portal/ehs/my-workitems",
    icon: "📋",
    description: "View and manage your assigned work items and tasks.",
    color: "bg-blue-600",
  },
  {
    title: "IM Dashboard",
    href: "/portal/ehs/im-dashboard",
    icon: "📊",
    description: "Incident Management - track open, in-progress, and closed incidents.",
    color: "bg-red-600",
  },
  {
    title: "MoC Dashboard",
    href: "/portal/ehs/moc-dashboard",
    icon: "🔄",
    description: "Management of Change - monitor change requests and approvals.",
    color: "bg-amber-600",
  },
  {
    title: "HITRA Dashboard",
    href: "/portal/ehs/hitra-dashboard",
    icon: "⚠️",
    description: "Hazard Identification & Risk Assessment matrix and register.",
    color: "bg-orange-600",
  },
  {
    title: "Location Maintenance",
    href: "/portal/ehs/location-maintenance",
    icon: "📍",
    description: "Manage site locations, areas, and sub-locations.",
    color: "bg-green-600",
  },
  {
    title: "Incident Reclassification",
    href: "/portal/ehs/incident-reclassification",
    icon: "🔁",
    description: "Re-categorize and reclassify submitted incident reports.",
    color: "bg-purple-600",
  },
  {
    title: "Internal LFI",
    href: "/portal/ehs/internal-lfi",
    icon: "📚",
    description: "Learning From Incidents - internal lessons and knowledge base.",
    color: "bg-teal-600",
  },
];

export default function EHSHomePage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#003366]">My EHS Module</h1>
        <p className="text-gray-500 text-sm mt-1">Environment, Health &amp; Safety — Enterprise Portal</p>
      </div>

      {/* Summary bar */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {[
          { label: "Open Incidents", value: "12", color: "text-red-600" },
          { label: "Pending Actions", value: "7", color: "text-amber-600" },
          { label: "Active MoCs", value: "4", color: "text-blue-600" },
          { label: "LFI Published", value: "23", color: "text-green-600" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
            <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Module grid */}
      <div className="grid grid-cols-3 gap-4">
        {modules.map((mod) => (
          <Link
            key={mod.href}
            href={mod.href}
            className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all group overflow-hidden"
          >
            <div className={`${mod.color} h-2`} />
            <div className="p-5">
              <div className="text-3xl mb-3">{mod.icon}</div>
              <div className="font-semibold text-gray-800 group-hover:text-[#003366] transition-colors">
                {mod.title}
              </div>
              <p className="text-sm text-gray-500 mt-1">{mod.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
