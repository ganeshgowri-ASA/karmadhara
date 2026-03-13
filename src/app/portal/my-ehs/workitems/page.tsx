"use client";

import { useState } from "react";

interface WorkItem {
  id: string;
  title: string;
  type: string;
  priority: "High" | "Medium" | "Low";
  status: "Open" | "In Progress" | "Pending Review" | "Closed";
  dueDate: string;
  assignedTo: string;
  location: string;
}

const mockWorkItems: WorkItem[] = [
  { id: "WI-2024-0041", title: "Annual Fire Extinguisher Inspection", type: "Inspection", priority: "High", status: "Open", dueDate: "2024-03-22", assignedTo: "R. Sharma", location: "Block A - Level 2" },
  { id: "WI-2024-0038", title: "PPE Compliance Audit - Q1", type: "Audit", priority: "High", status: "In Progress", dueDate: "2024-03-25", assignedTo: "S. Patel", location: "Manufacturing Floor" },
  { id: "WI-2024-0035", title: "Corrective Action: Near Miss INC-0892", type: "Corrective Action", priority: "Medium", status: "Pending Review", dueDate: "2024-03-18", assignedTo: "A. Kumar", location: "Warehouse B" },
  { id: "WI-2024-0033", title: "Safety Walkthrough - Utilities Area", type: "Walkthrough", priority: "Low", status: "Open", dueDate: "2024-03-30", assignedTo: "P. Mehta", location: "Utilities Block" },
  { id: "WI-2024-0029", title: "Update Emergency Evacuation Plan", type: "Document Review", priority: "High", status: "In Progress", dueDate: "2024-03-20", assignedTo: "R. Sharma", location: "Admin Office" },
  { id: "WI-2024-0027", title: "Electrical Safety Training Completion", type: "Training", priority: "Medium", status: "Open", dueDate: "2024-04-05", assignedTo: "M. Singh", location: "Conference Room 1" },
  { id: "WI-2024-0024", title: "Spill Kit Replenishment - Lab Block", type: "Maintenance", priority: "Medium", status: "Open", dueDate: "2024-03-28", assignedTo: "N. Verma", location: "Laboratory Block" },
  { id: "WI-2024-0021", title: "LOTO Procedure Update - Machine #4", type: "Procedure Update", priority: "High", status: "Pending Review", dueDate: "2024-03-15", assignedTo: "A. Kumar", location: "Manufacturing Floor" },
  { id: "WI-2024-0018", title: "Monthly Safety Committee Meeting Minutes", type: "Document Review", priority: "Low", status: "Closed", dueDate: "2024-03-10", assignedTo: "P. Mehta", location: "Admin Office" },
  { id: "WI-2024-0015", title: "Forklift Operator Recertification", type: "Training", priority: "High", status: "Closed", dueDate: "2024-03-08", assignedTo: "S. Patel", location: "Warehouse A" },
];

const priorityColors: Record<string, string> = {
  High: "bg-red-100 text-red-700",
  Medium: "bg-yellow-100 text-yellow-700",
  Low: "bg-gray-100 text-gray-600",
};

const statusColors: Record<string, string> = {
  Open: "bg-blue-100 text-blue-700",
  "In Progress": "bg-purple-100 text-purple-700",
  "Pending Review": "bg-amber-100 text-amber-700",
  Closed: "bg-green-100 text-green-700",
};

type FilterStatus = "All" | WorkItem["status"];

export default function WorkitemsPage() {
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("All");
  const [search, setSearch] = useState("");

  const filtered = mockWorkItems.filter((item) => {
    const matchesStatus = filterStatus === "All" || item.status === filterStatus;
    const matchesSearch =
      search === "" ||
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.id.toLowerCase().includes(search.toLowerCase()) ||
      item.type.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const counts = {
    Open: mockWorkItems.filter((w) => w.status === "Open").length,
    "In Progress": mockWorkItems.filter((w) => w.status === "In Progress").length,
    "Pending Review": mockWorkItems.filter((w) => w.status === "Pending Review").length,
    Closed: mockWorkItems.filter((w) => w.status === "Closed").length,
  };

  return (
    <div className="p-4 space-y-3">
      {/* KPI Summary */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Open", count: counts["Open"], color: "text-blue-600", bg: "bg-blue-50 border-blue-200" },
          { label: "In Progress", count: counts["In Progress"], color: "text-purple-600", bg: "bg-purple-50 border-purple-200" },
          { label: "Pending Review", count: counts["Pending Review"], color: "text-amber-600", bg: "bg-amber-50 border-amber-200" },
          { label: "Closed", count: counts["Closed"], color: "text-green-600", bg: "bg-green-50 border-green-200" },
        ].map((kpi) => (
          <button
            key={kpi.label}
            onClick={() => setFilterStatus(filterStatus === kpi.label ? "All" : kpi.label as FilterStatus)}
            className={`border rounded p-3 text-left transition-all hover:shadow-sm ${kpi.bg} ${filterStatus === kpi.label ? "ring-2 ring-[#003399]" : ""}`}
          >
            <div className={`text-2xl font-bold ${kpi.color}`}>{kpi.count}</div>
            <div className="text-xs text-gray-600 mt-0.5">{kpi.label}</div>
          </button>
        ))}
      </div>

      {/* Workitems Table */}
      <div className="bg-white border border-gray-200 rounded shadow-sm">
        <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t flex items-center justify-between">
          <span>My EHS Workitems</span>
          <span className="text-blue-200 font-normal">{filtered.length} of {mockWorkItems.length} items</span>
        </div>

        {/* Toolbar */}
        <div className="px-3 py-2 border-b border-gray-100 flex items-center gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by ID, title, or type..."
            className="flex-1 border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:border-[#003399]"
          />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as FilterStatus)}
            className="border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:border-[#003399]"
          >
            <option value="All">All Statuses</option>
            <option>Open</option>
            <option>In Progress</option>
            <option>Pending Review</option>
            <option>Closed</option>
          </select>
          {(filterStatus !== "All" || search) && (
            <button
              onClick={() => { setFilterStatus("All"); setSearch(""); }}
              className="px-2 py-1 text-xs text-gray-500 border border-gray-300 rounded hover:bg-gray-50"
            >
              Clear
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-50 text-gray-600 border-b border-gray-100">
                <th className="px-3 py-2 text-left font-medium">Work Item ID</th>
                <th className="px-3 py-2 text-left font-medium">Title</th>
                <th className="px-3 py-2 text-left font-medium">Type</th>
                <th className="px-3 py-2 text-left font-medium">Priority</th>
                <th className="px-3 py-2 text-left font-medium">Status</th>
                <th className="px-3 py-2 text-left font-medium">Due Date</th>
                <th className="px-3 py-2 text-left font-medium">Assigned To</th>
                <th className="px-3 py-2 text-left font-medium">Location</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-3 py-8 text-center text-gray-400">
                    No workitems match the current filter.
                  </td>
                </tr>
              ) : (
                filtered.map((item, i) => (
                  <tr
                    key={item.id}
                    className={`border-b border-gray-100 hover:bg-blue-50 cursor-pointer ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
                  >
                    <td className="px-3 py-2 text-[#003399] font-medium whitespace-nowrap">{item.id}</td>
                    <td className="px-3 py-2 font-medium text-gray-800">{item.title}</td>
                    <td className="px-3 py-2 text-gray-600 whitespace-nowrap">{item.type}</td>
                    <td className="px-3 py-2">
                      <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${priorityColors[item.priority]}`}>
                        {item.priority}
                      </span>
                    </td>
                    <td className="px-3 py-2">
                      <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${statusColors[item.status]}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-gray-500 whitespace-nowrap">{item.dueDate}</td>
                    <td className="px-3 py-2 text-gray-600 whitespace-nowrap">{item.assignedTo}</td>
                    <td className="px-3 py-2 text-gray-500">{item.location}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
