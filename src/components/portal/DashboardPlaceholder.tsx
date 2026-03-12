"use client";

import React, { useState } from "react";
import { useToast } from "@/components/portal/Toast";

interface DashboardPlaceholderProps {
  title: string;
  subtitle?: string;
}

const tableRows = [
  { id: "001", desc: "Annual EHS Audit - Q1", priority: "High", status: "Open", due: "2024-03-20" },
  { id: "002", desc: "Safety Training Completion", priority: "Medium", status: "In Progress", due: "2024-03-25" },
  { id: "003", desc: "Corrective Action Follow-up", priority: "High", status: "Overdue", due: "2024-03-05" },
  { id: "004", desc: "Equipment Inspection Report", priority: "Low", status: "Closed", due: "2024-03-10" },
  { id: "005", desc: "Fire Safety Drill Documentation", priority: "Medium", status: "Open", due: "2024-03-28" },
  { id: "006", desc: "Hazardous Material Audit", priority: "High", status: "In Progress", due: "2024-03-30" },
];

const filterOptions = {
  priority: ["All", "High", "Medium", "Low"],
  status: ["All", "Open", "In Progress", "Overdue", "Closed"],
};

export default function DashboardPlaceholder({ title, subtitle }: DashboardPlaceholderProps) {
  const { addToast } = useToast();
  const [showFilter, setShowFilter] = useState(false);
  const [filterPriority, setFilterPriority] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const bars = [40, 65, 55, 70, 45, 80, 60, 75, 50, 85, 55, 90];
  const pieData = [
    { label: "Open", value: 35, color: "#3B82F6" },
    { label: "In Progress", value: 25, color: "#F59E0B" },
    { label: "Closed", value: 30, color: "#10B981" },
    { label: "Overdue", value: 10, color: "#EF4444" },
  ];

  const filteredRows = tableRows.filter((row) => {
    const matchPriority = filterPriority === "All" || row.priority === filterPriority;
    const matchStatus = filterStatus === "All" || row.status === filterStatus;
    return matchPriority && matchStatus;
  });

  const handleExport = () => {
    const headers = ["ID", "Description", "Priority", "Status", "Due Date"];
    const csvRows = [
      headers.join(","),
      ...filteredRows.map((row) =>
        [row.id, `"${row.desc}"`, row.priority, row.status, row.due].join(",")
      ),
    ];
    const csvContent = csvRows.join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title.replace(/\s+/g, "_")}_export_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    addToast(`Exported ${filteredRows.length} rows to CSV`, "success");
  };

  const handleApplyFilter = () => {
    setShowFilter(false);
    const parts = [];
    if (filterPriority !== "All") parts.push(`Priority: ${filterPriority}`);
    if (filterStatus !== "All") parts.push(`Status: ${filterStatus}`);
    const msg = parts.length > 0
      ? `Filter applied — ${parts.join(", ")}. Showing ${filteredRows.length} items.`
      : `Filter cleared. Showing all ${tableRows.length} items.`;
    addToast(msg, "info");
  };

  const handleClearFilter = () => {
    setFilterPriority("All");
    setFilterStatus("All");
    setShowFilter(false);
    addToast("Filters cleared.", "info");
  };

  const hasActiveFilter = filterPriority !== "All" || filterStatus !== "All";

  return (
    <div className="p-4 space-y-4">
      <div className="bg-white border border-gray-200 rounded shadow-sm">
        <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t flex items-center justify-between">
          <span>{title}</span>
          <div className="flex gap-2 text-blue-200 font-normal items-center">
            <button
              onClick={handleExport}
              className="hover:text-white px-2 py-0.5 rounded hover:bg-white/10 transition-colors"
              title="Export table data as CSV"
            >
              ↓ Export
            </button>
            <div className="relative">
              <button
                onClick={() => setShowFilter(!showFilter)}
                className={`hover:text-white px-2 py-0.5 rounded hover:bg-white/10 transition-colors ${hasActiveFilter ? "text-white font-semibold" : ""}`}
                title="Filter table"
              >
                ⧖ Filter{hasActiveFilter ? " ●" : ""}
              </button>
              {showFilter && (
                <div className="absolute top-full right-0 mt-1 bg-white border border-gray-200 shadow-lg rounded z-50 w-52 text-gray-800">
                  <div className="px-3 py-2 bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-600">
                    Filter Options
                  </div>
                  <div className="p-3 space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Priority</label>
                      <select
                        value={filterPriority}
                        onChange={(e) => setFilterPriority(e.target.value)}
                        className="w-full border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:border-[#003399]"
                      >
                        {filterOptions.priority.map((opt) => (
                          <option key={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">Status</label>
                      <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="w-full border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:border-[#003399]"
                      >
                        {filterOptions.status.map((opt) => (
                          <option key={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex gap-2 pt-1">
                      <button
                        onClick={handleApplyFilter}
                        className="flex-1 px-2 py-1 bg-[#003399] text-white text-xs rounded hover:bg-[#0044CC]"
                      >
                        Apply
                      </button>
                      <button
                        onClick={handleClearFilter}
                        className="flex-1 px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded hover:bg-gray-200"
                      >
                        Clear
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        {subtitle && (
          <div className="px-3 py-1 bg-blue-50 border-b border-gray-200 text-xs text-gray-500">{subtitle}</div>
        )}

        {/* KPI Cards */}
        <div className="p-3 grid grid-cols-4 gap-3">
          {[
            { label: "Total Items", value: "156", trend: "↑ 12%", color: "text-blue-600" },
            { label: "Open", value: "54", trend: "↓ 5%", color: "text-yellow-600" },
            { label: "Completed", value: "89", trend: "↑ 8%", color: "text-green-600" },
            { label: "Overdue", value: "13", trend: "↓ 3%", color: "text-red-600" },
          ].map((kpi, i) => (
            <div key={i} className="border border-gray-100 rounded p-3 hover:shadow-sm transition-shadow">
              <div className="text-xl font-bold text-gray-800">{kpi.value}</div>
              <div className="text-xs text-gray-500 mt-0.5">{kpi.label}</div>
              <div className={`text-xs font-medium mt-1 ${kpi.color}`}>{kpi.trend}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Bar Chart Mock */}
        <div className="bg-white border border-gray-200 rounded shadow-sm">
          <div className="px-3 py-2 border-b border-gray-100 text-xs font-semibold text-gray-700">
            Monthly Trend
          </div>
          <div className="p-3">
            <div className="flex items-end gap-1 h-24">
              {bars.map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-0.5">
                  <div
                    className="w-full bg-[#003399] rounded-t hover:bg-[#0044CC] transition-colors"
                    style={{ height: `${h}%` }}
                    title={`${months[i]}: ${h}`}
                  />
                </div>
              ))}
            </div>
            <div className="flex items-center gap-1 mt-1">
              {months.map((m, i) => (
                <div key={i} className="flex-1 text-center text-gray-400" style={{ fontSize: "8px" }}>{m}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Pie Chart Mock */}
        <div className="bg-white border border-gray-200 rounded shadow-sm">
          <div className="px-3 py-2 border-b border-gray-100 text-xs font-semibold text-gray-700">
            Status Distribution
          </div>
          <div className="p-3 flex items-center gap-4">
            <div className="relative w-20 h-20 flex-shrink-0">
              <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                {pieData.reduce((acc, d, i) => {
                  const total = pieData.reduce((s, p) => s + p.value, 0);
                  const pct = (d.value / total) * 100;
                  const dashArr = `${pct} ${100 - pct}`;
                  const offset = pieData.slice(0, i).reduce((s, p) => s + (p.value / total) * 100, 25);
                  acc.push(
                    <circle
                      key={i}
                      cx="18" cy="18" r="15.9"
                      fill="transparent"
                      stroke={d.color}
                      strokeWidth="3.8"
                      strokeDasharray={dashArr}
                      strokeDashoffset={-offset}
                    />
                  );
                  return acc;
                }, [] as React.ReactElement[])}
              </svg>
            </div>
            <div className="space-y-1 flex-1">
              {pieData.map((d, i) => (
                <div key={i} className="flex items-center gap-1.5 text-xs">
                  <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: d.color }} />
                  <span className="text-gray-600">{d.label}</span>
                  <span className="ml-auto font-medium text-gray-700">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Items Table */}
      <div className="bg-white border border-gray-200 rounded shadow-sm">
        <div className="px-3 py-2 border-b border-gray-100 text-xs font-semibold text-gray-700 flex items-center justify-between">
          <span>Recent Items</span>
          {hasActiveFilter && (
            <span className="text-blue-600 text-xs">Filtered: {filteredRows.length} of {tableRows.length}</span>
          )}
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-50 text-gray-600 border-b border-gray-100">
              <th className="px-3 py-2 text-left font-medium">ID</th>
              <th className="px-3 py-2 text-left font-medium">Description</th>
              <th className="px-3 py-2 text-left font-medium">Priority</th>
              <th className="px-3 py-2 text-left font-medium">Status</th>
              <th className="px-3 py-2 text-left font-medium">Due Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredRows.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-3 py-6 text-center text-gray-400">No items match the current filter.</td>
              </tr>
            ) : (
              filteredRows.map((row, i) => (
                <tr key={row.id} className={`border-b border-gray-100 hover:bg-blue-50 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                  <td className="px-3 py-2 text-[#003399] font-medium">{row.id}</td>
                  <td className="px-3 py-2">{row.desc}</td>
                  <td className="px-3 py-2">
                    <span className={`px-1.5 py-0.5 rounded text-xs ${row.priority === "High" ? "bg-red-100 text-red-700" : row.priority === "Medium" ? "bg-yellow-100 text-yellow-700" : "bg-gray-100 text-gray-600"}`}>{row.priority}</span>
                  </td>
                  <td className="px-3 py-2">
                    <span className={`px-1.5 py-0.5 rounded text-xs ${row.status === "Open" ? "bg-blue-100 text-blue-700" : row.status === "In Progress" ? "bg-purple-100 text-purple-700" : row.status === "Overdue" ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"}`}>{row.status}</span>
                  </td>
                  <td className="px-3 py-2 text-gray-500">{row.due}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
