"use client";
import { useState } from "react";

type Incident = {
  id: string;
  type: string;
  title: string;
  location: string;
  reportedDate: string;
  status: "Open" | "In Progress" | "Closed";
  severity: "Critical" | "High" | "Medium" | "Low";
  assignee: string;
};

const incidents: Incident[] = [
  { id: "INC-2024-051", type: "Near Miss", title: "Unsecured ladder in Maintenance Bay 2", location: "Site A - Maintenance", reportedDate: "2024-03-12", status: "Open", severity: "Medium", assignee: "R. Patel" },
  { id: "INC-2024-050", type: "First Aid", title: "Minor cut during pipe fitting — PPE non-compliance", location: "Site B - Production", reportedDate: "2024-03-11", status: "In Progress", severity: "Low", assignee: "S. Kumar" },
  { id: "INC-2024-049", type: "LTI", title: "Forklift collision with pedestrian gate", location: "Site A - Warehouse", reportedDate: "2024-03-10", status: "In Progress", severity: "Critical", assignee: "J. Smith" },
  { id: "INC-2024-048", type: "Property Damage", title: "Spillage of hydraulic oil in compressor room", location: "Site C - Utility", reportedDate: "2024-03-09", status: "Open", severity: "High", assignee: "M. Ali" },
  { id: "INC-2024-047", type: "Environmental", title: "Effluent discharge detected near stormwater drain", location: "Site B - External", reportedDate: "2024-03-08", status: "In Progress", severity: "High", assignee: "A. Chen" },
  { id: "INC-2024-046", type: "Near Miss", title: "Hot work without permit found in restricted zone", location: "Site A - Zone 4", reportedDate: "2024-03-07", status: "Closed", severity: "High", assignee: "B. Rao" },
  { id: "INC-2024-045", type: "First Aid", title: "Employee slipped on wet floor near cafeteria", location: "Site A - Admin", reportedDate: "2024-03-06", status: "Closed", severity: "Low", assignee: "R. Patel" },
  { id: "INC-2024-044", type: "Fire", title: "Small electrical fire in switchroom — self-extinguished", location: "Site C - Electrical", reportedDate: "2024-03-05", status: "Closed", severity: "Critical", assignee: "J. Smith" },
];

const incidentTypes = [
  { label: "Total Incidents", count: 48, sub: "YTD 2024", color: "bg-[#003366]", text: "text-white" },
  { label: "Open", count: 12, sub: "Requires action", color: "bg-red-600", text: "text-white" },
  { label: "In Progress", count: 9, sub: "Under investigation", color: "bg-amber-500", text: "text-white" },
  { label: "Closed", count: 27, sub: "Resolved", color: "bg-green-600", text: "text-white" },
];

const incidentByType = [
  { type: "Near Miss", open: 5, inProgress: 3, closed: 12, total: 20 },
  { type: "First Aid", open: 3, inProgress: 2, closed: 8, total: 13 },
  { type: "LTI", open: 1, inProgress: 2, closed: 2, total: 5 },
  { type: "Property Damage", open: 2, inProgress: 1, closed: 3, total: 6 },
  { type: "Environmental", open: 1, inProgress: 1, closed: 1, total: 3 },
  { type: "Fire", open: 0, inProgress: 0, closed: 1, total: 1 },
];

const siteData = [
  { site: "Site A", open: 5, inProgress: 4, closed: 13 },
  { site: "Site B", open: 4, inProgress: 3, closed: 8 },
  { site: "Site C", open: 3, inProgress: 2, closed: 6 },
];

const severityColors: Record<string, string> = {
  Critical: "bg-red-100 text-red-800 border-red-300",
  High: "bg-orange-100 text-orange-800 border-orange-300",
  Medium: "bg-yellow-100 text-yellow-800 border-yellow-300",
  Low: "bg-green-100 text-green-800 border-green-300",
};

const statusColors: Record<string, string> = {
  Open: "bg-red-100 text-red-700 border-red-300",
  "In Progress": "bg-amber-100 text-amber-700 border-amber-300",
  Closed: "bg-green-100 text-green-700 border-green-300",
};

export default function IMDashboardPage() {
  const [statusFilter, setStatusFilter] = useState<string>("All");

  const filtered = incidents.filter(
    (i) => statusFilter === "All" || i.status === statusFilter
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#003366]">IM Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">
          Incident Management — Monitor, track and close EHS incidents across all sites.
        </p>
        <div className="mt-2 text-xs text-gray-400">Data period: January – March 2024 | All Sites</div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {incidentTypes.map((kpi) => (
          <div key={kpi.label} className={`${kpi.color} ${kpi.text} rounded-xl p-5 shadow-md`}>
            <div className="text-4xl font-bold">{kpi.count}</div>
            <div className="text-base font-semibold mt-1">{kpi.label}</div>
            <div className="text-xs mt-1 opacity-80">{kpi.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {/* Incident by type breakdown */}
        <div className="col-span-2 bg-white rounded-lg border border-gray-200 shadow-sm p-5">
          <h2 className="font-semibold text-[#003366] mb-4">Incident Count by Type &amp; Status</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-gray-500 border-b border-gray-200">
                <th className="pb-2 font-medium">Incident Type</th>
                <th className="pb-2 font-medium text-red-600">Open</th>
                <th className="pb-2 font-medium text-amber-600">In Progress</th>
                <th className="pb-2 font-medium text-green-600">Closed</th>
                <th className="pb-2 font-medium text-gray-700">Total</th>
              </tr>
            </thead>
            <tbody>
              {incidentByType.map((row) => (
                <tr key={row.type} className="border-b border-gray-50 hover:bg-gray-50">
                  <td className="py-2 text-gray-700 font-medium">{row.type}</td>
                  <td className="py-2">
                    <div className="flex items-center gap-2">
                      <div className="bg-red-500 h-2 rounded-full" style={{ width: `${(row.open / 5) * 40}px`, minWidth: "4px" }} />
                      <span className="text-red-700 font-semibold">{row.open}</span>
                    </div>
                  </td>
                  <td className="py-2">
                    <div className="flex items-center gap-2">
                      <div className="bg-amber-400 h-2 rounded-full" style={{ width: `${(row.inProgress / 5) * 40}px`, minWidth: "4px" }} />
                      <span className="text-amber-700 font-semibold">{row.inProgress}</span>
                    </div>
                  </td>
                  <td className="py-2">
                    <div className="flex items-center gap-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: `${(row.closed / 13) * 40}px`, minWidth: "4px" }} />
                      <span className="text-green-700 font-semibold">{row.closed}</span>
                    </div>
                  </td>
                  <td className="py-2 text-gray-600 font-semibold">{row.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* By site */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
          <h2 className="font-semibold text-[#003366] mb-4">Incidents by Site</h2>
          <div className="space-y-4">
            {siteData.map((site) => {
              const total = site.open + site.inProgress + site.closed;
              return (
                <div key={site.site}>
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span className="font-semibold text-gray-700">{site.site}</span>
                    <span>{total} total</span>
                  </div>
                  <div className="flex rounded overflow-hidden h-5 text-xs font-medium">
                    {site.open > 0 && (
                      <div className="bg-red-500 text-white flex items-center justify-center" style={{ width: `${(site.open / total) * 100}%` }}>
                        {site.open}
                      </div>
                    )}
                    {site.inProgress > 0 && (
                      <div className="bg-amber-400 text-white flex items-center justify-center" style={{ width: `${(site.inProgress / total) * 100}%` }}>
                        {site.inProgress}
                      </div>
                    )}
                    {site.closed > 0 && (
                      <div className="bg-green-500 text-white flex items-center justify-center" style={{ width: `${(site.closed / total) * 100}%` }}>
                        {site.closed}
                      </div>
                    )}
                  </div>
                  <div className="flex gap-3 mt-1 text-xs text-gray-500">
                    <span className="text-red-600">■ Open: {site.open}</span>
                    <span className="text-amber-600">■ WIP: {site.inProgress}</span>
                    <span className="text-green-600">■ Closed: {site.closed}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* TRIR indicator */}
          <div className="mt-6 p-3 bg-blue-50 rounded-lg border border-blue-100">
            <div className="text-xs font-semibold text-[#003366] mb-2">Key Safety Metrics</div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-gray-600">TRIR (YTD)</span>
                <span className="font-bold text-red-600">2.14</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-600">LTIR (YTD)</span>
                <span className="font-bold text-amber-600">0.42</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-600">Days Since LTI</span>
                <span className="font-bold text-green-600">14</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent incidents table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="font-semibold text-[#003366]">Recent Incidents</h2>
          <div className="flex gap-1">
            {["All", "Open", "In Progress", "Closed"].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1 rounded text-xs transition-colors ${
                  statusFilter === s
                    ? "bg-[#003366] text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 text-left text-xs text-gray-500 border-b border-gray-200">
              <th className="px-4 py-3 font-medium">Incident ID</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Location</th>
              <th className="px-4 py-3 font-medium">Severity</th>
              <th className="px-4 py-3 font-medium">Reported</th>
              <th className="px-4 py-3 font-medium">Assignee</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((inc, idx) => (
              <tr key={inc.id} className={`border-t border-gray-100 hover:bg-blue-50 transition-colors ${idx % 2 === 0 ? "" : "bg-gray-50/50"}`}>
                <td className="px-4 py-3 font-mono text-xs text-blue-700 font-medium">{inc.id}</td>
                <td className="px-4 py-3 text-gray-600 text-xs">{inc.type}</td>
                <td className="px-4 py-3 text-gray-800 text-xs max-w-xs">{inc.title}</td>
                <td className="px-4 py-3 text-gray-500 text-xs">{inc.location}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded border text-xs font-medium ${severityColors[inc.severity]}`}>
                    {inc.severity}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-500 text-xs">{inc.reportedDate}</td>
                <td className="px-4 py-3 text-gray-600 text-xs">{inc.assignee}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded border text-xs font-medium ${statusColors[inc.status]}`}>
                    {inc.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 flex justify-between items-center">
          <span className="text-xs text-gray-500">Showing {filtered.length} incidents</span>
          <button className="text-xs text-blue-600 hover:underline font-medium">View All Incidents →</button>
        </div>
      </div>
    </div>
  );
}
