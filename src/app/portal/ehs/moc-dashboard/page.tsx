"use client";
import { useState } from "react";

type MoCItem = {
  id: string;
  title: string;
  category: string;
  initiator: string;
  site: string;
  submittedDate: string;
  targetDate: string;
  status: "Draft" | "Pending Review" | "Approved" | "In Implementation" | "Closed" | "Rejected";
  risk: "High" | "Medium" | "Low";
};

const mocItems: MoCItem[] = [
  { id: "MOC-2024-012", title: "Replacement of centrifugal pump P-301 with higher capacity unit", category: "Equipment Change", initiator: "K. Sharma", site: "Site A", submittedDate: "2024-03-01", targetDate: "2024-04-15", status: "In Implementation", risk: "High" },
  { id: "MOC-2024-011", title: "Introduction of new chemical solvent in coating process line 3", category: "Material Change", initiator: "A. Chen", site: "Site B", submittedDate: "2024-02-28", targetDate: "2024-03-30", status: "Pending Review", risk: "High" },
  { id: "MOC-2024-010", title: "Modification to emergency shutdown procedure SOP-EHS-017", category: "Procedure Change", initiator: "R. Patel", site: "Site A", submittedDate: "2024-02-20", targetDate: "2024-03-20", status: "Approved", risk: "Medium" },
  { id: "MOC-2024-009", title: "Temporary bypass of pressure relief valve PRV-122 for maintenance", category: "Temporary Change", initiator: "J. Smith", site: "Site C", submittedDate: "2024-02-15", targetDate: "2024-02-22", status: "Closed", risk: "High" },
  { id: "MOC-2024-008", title: "Update to electrical single-line diagram — new transformer installation", category: "Engineering Change", initiator: "M. Ali", site: "Site A", submittedDate: "2024-02-10", targetDate: "2024-03-31", status: "In Implementation", risk: "Medium" },
  { id: "MOC-2024-007", title: "Addition of new workstation in QC laboratory", category: "Facility Change", initiator: "S. Kumar", site: "Site B", submittedDate: "2024-02-05", targetDate: "2024-03-10", status: "Approved", risk: "Low" },
  { id: "MOC-2024-006", title: "Proposed change to shift handover process for night shift teams", category: "Procedure Change", initiator: "B. Rao", site: "Site C", submittedDate: "2024-01-30", targetDate: "2024-02-28", status: "Rejected", risk: "Low" },
  { id: "MOC-2024-005", title: "New vendor qualification for fire suppression chemicals", category: "Material Change", initiator: "K. Sharma", site: "Site A", submittedDate: "2024-01-25", targetDate: "2024-02-25", status: "Closed", risk: "Medium" },
];

const statusConfig: Record<MoCItem["status"], { color: string; bg: string; badge: string }> = {
  Draft: { color: "text-gray-600", bg: "bg-gray-50", badge: "bg-gray-100 text-gray-700 border-gray-300" },
  "Pending Review": { color: "text-amber-700", bg: "bg-amber-50", badge: "bg-amber-100 text-amber-800 border-amber-300" },
  Approved: { color: "text-blue-700", bg: "bg-blue-50", badge: "bg-blue-100 text-blue-800 border-blue-300" },
  "In Implementation": { color: "text-purple-700", bg: "bg-purple-50", badge: "bg-purple-100 text-purple-800 border-purple-300" },
  Closed: { color: "text-green-700", bg: "bg-green-50", badge: "bg-green-100 text-green-800 border-green-300" },
  Rejected: { color: "text-red-700", bg: "bg-red-50", badge: "bg-red-100 text-red-800 border-red-300" },
};

const riskColors: Record<MoCItem["risk"], string> = {
  High: "text-red-700 font-semibold",
  Medium: "text-amber-600 font-medium",
  Low: "text-green-600",
};

const kpis = [
  { label: "Total MoCs (YTD)", value: 12, color: "bg-[#003366] text-white" },
  { label: "Pending Review", value: 1, color: "bg-amber-500 text-white" },
  { label: "Approved / In Progress", value: 4, color: "bg-blue-600 text-white" },
  { label: "Closed", value: 5, color: "bg-green-600 text-white" },
  { label: "Rejected", value: 1, color: "bg-red-600 text-white" },
  { label: "High Risk MoCs", value: 4, color: "bg-orange-600 text-white" },
];

const categories = [
  { name: "Equipment Change", count: 3, color: "bg-blue-500" },
  { name: "Procedure Change", count: 3, color: "bg-purple-500" },
  { name: "Material Change", count: 2, color: "bg-orange-500" },
  { name: "Temporary Change", count: 1, color: "bg-yellow-500" },
  { name: "Engineering Change", count: 1, color: "bg-teal-500" },
  { name: "Facility Change", count: 1, color: "bg-green-500" },
  { name: "Other", count: 1, color: "bg-gray-400" },
];

export default function MoCDashboardPage() {
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = mocItems.filter((m) => statusFilter === "All" || m.status === statusFilter);
  const statuses = ["All", "Pending Review", "Approved", "In Implementation", "Closed", "Rejected"];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#003366]">MoC Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">
          Management of Change — Track and govern all planned changes across facilities.
        </p>
        <div className="mt-2 text-xs text-gray-400">Period: January – March 2024 | All Sites</div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-6 gap-3 mb-6">
        {kpis.map((kpi) => (
          <div key={kpi.label} className={`${kpi.color} rounded-xl p-4 shadow-md`}>
            <div className="text-3xl font-bold">{kpi.value}</div>
            <div className="text-xs font-medium mt-1 opacity-90">{kpi.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {/* Change pipeline visual */}
        <div className="col-span-2 bg-white rounded-lg border border-gray-200 shadow-sm p-5">
          <h2 className="font-semibold text-[#003366] mb-4">Change Pipeline</h2>
          <div className="flex items-center gap-0">
            {[
              { stage: "Draft", count: 0, color: "bg-gray-200 text-gray-600" },
              { stage: "Pending Review", count: 1, color: "bg-amber-400 text-white" },
              { stage: "Approved", count: 2, color: "bg-blue-500 text-white" },
              { stage: "In Implementation", count: 2, color: "bg-purple-500 text-white" },
              { stage: "Closed", count: 5, color: "bg-green-500 text-white" },
            ].map((stage, idx) => (
              <div key={stage.stage} className="flex items-center flex-1">
                <div className={`${stage.color} flex-1 py-5 text-center relative`} style={{ clipPath: idx < 4 ? "polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%, 12px 50%)" : "polygon(0 0, 100% 0, 100% 100%, 0 100%, 12px 50%)" }}>
                  <div className="text-xl font-bold">{stage.count}</div>
                  <div className="text-xs font-medium">{stage.stage}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Change by category */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Changes by Category</h3>
            <div className="space-y-2">
              {categories.map((cat) => (
                <div key={cat.name} className="flex items-center gap-3 text-sm">
                  <div className="w-32 text-gray-600 text-xs">{cat.name}</div>
                  <div className="flex-1 bg-gray-100 rounded-full h-5 overflow-hidden">
                    <div
                      className={`${cat.color} h-full rounded-full flex items-center px-2 text-white text-xs font-medium`}
                      style={{ width: `${(cat.count / 4) * 100}%`, minWidth: "24px" }}
                    >
                      {cat.count}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Status overview cards */}
        <div className="space-y-3">
          <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Status Summary</div>
            <div className="space-y-2">
              {Object.entries(statusConfig).map(([status, cfg]) => {
                const count = mocItems.filter((m) => m.status === status).length;
                return (
                  <div key={status} className={`flex justify-between items-center rounded p-2 ${cfg.bg}`}>
                    <span className={`text-xs font-medium ${cfg.color}`}>{status}</span>
                    <span className={`text-xs font-bold border rounded px-1.5 py-0.5 ${cfg.badge}`}>{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="text-xs font-semibold text-amber-700 mb-2">Attention Required</div>
            <div className="space-y-2">
              <div className="text-xs text-amber-800">
                <span className="font-bold">1</span> MoC awaiting review past target date
              </div>
              <div className="text-xs text-amber-800">
                <span className="font-bold">3</span> High-risk MoCs in active implementation
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MoC register table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="font-semibold text-[#003366]">MoC Register</h2>
          <div className="flex flex-wrap gap-1">
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1 rounded text-xs transition-colors ${
                  statusFilter === s ? "bg-[#003366] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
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
              <th className="px-4 py-3 font-medium">MoC ID</th>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Site</th>
              <th className="px-4 py-3 font-medium">Risk</th>
              <th className="px-4 py-3 font-medium">Initiator</th>
              <th className="px-4 py-3 font-medium">Target Date</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((moc, idx) => (
              <tr key={moc.id} className={`border-t border-gray-100 hover:bg-blue-50 transition-colors ${idx % 2 === 0 ? "" : "bg-gray-50/50"}`}>
                <td className="px-4 py-3 font-mono text-xs text-blue-700 font-medium">{moc.id}</td>
                <td className="px-4 py-3 text-gray-800 text-xs max-w-xs">{moc.title}</td>
                <td className="px-4 py-3 text-gray-500 text-xs">{moc.category}</td>
                <td className="px-4 py-3 text-gray-500 text-xs">{moc.site}</td>
                <td className={`px-4 py-3 text-xs ${riskColors[moc.risk]}`}>{moc.risk}</td>
                <td className="px-4 py-3 text-gray-600 text-xs">{moc.initiator}</td>
                <td className="px-4 py-3 text-gray-500 text-xs">{moc.targetDate}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded border text-xs font-medium ${statusConfig[moc.status].badge}`}>
                    {moc.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 flex justify-between">
          <span className="text-xs text-gray-500">Showing {filtered.length} of {mocItems.length} MoC requests</span>
          <button className="text-xs text-blue-600 hover:underline font-medium">Export Register →</button>
        </div>
      </div>
    </div>
  );
}
