"use client";
import { useState } from "react";

type WorkItem = {
  id: string;
  type: string;
  title: string;
  assignedDate: string;
  dueDate: string;
  status: "Pending" | "In Progress" | "Overdue" | "Completed";
  priority: "High" | "Medium" | "Low";
  module: string;
};

const workItems: WorkItem[] = [
  {
    id: "WI-2024-001",
    type: "Action Item",
    title: "Conduct monthly fire extinguisher inspection at Block A",
    assignedDate: "2024-03-01",
    dueDate: "2024-03-15",
    status: "Overdue",
    priority: "High",
    module: "IM Dashboard",
  },
  {
    id: "WI-2024-002",
    type: "Approval",
    title: "Review and approve MoC request for Compressor Unit #3 modification",
    assignedDate: "2024-03-05",
    dueDate: "2024-03-20",
    status: "Pending",
    priority: "High",
    module: "MoC Dashboard",
  },
  {
    id: "WI-2024-003",
    type: "Investigation",
    title: "Complete root cause analysis for slip & fall incident at Warehouse D",
    assignedDate: "2024-03-07",
    dueDate: "2024-03-21",
    status: "In Progress",
    priority: "High",
    module: "IM Dashboard",
  },
  {
    id: "WI-2024-004",
    type: "Risk Assessment",
    title: "HITRA review for new chemical storage area at Site 2",
    assignedDate: "2024-03-08",
    dueDate: "2024-03-25",
    status: "In Progress",
    priority: "Medium",
    module: "HITRA",
  },
  {
    id: "WI-2024-005",
    type: "Training",
    title: "Complete mandatory EHS refresher training — Q1 2024",
    assignedDate: "2024-02-15",
    dueDate: "2024-03-31",
    status: "Pending",
    priority: "Medium",
    module: "LFI",
  },
  {
    id: "WI-2024-006",
    type: "Verification",
    title: "Verify closure of corrective actions from audit finding #AF-2024-07",
    assignedDate: "2024-03-10",
    dueDate: "2024-04-05",
    status: "Pending",
    priority: "Low",
    module: "IM Dashboard",
  },
  {
    id: "WI-2024-007",
    type: "Reclassification",
    title: "Reclassify incident INC-2024-045 from Near Miss to First Aid",
    assignedDate: "2024-03-11",
    dueDate: "2024-03-18",
    status: "Pending",
    priority: "Medium",
    module: "Incident Reclassification",
  },
  {
    id: "WI-2024-008",
    type: "Location Update",
    title: "Update location hierarchy for newly commissioned Sub-Station 7",
    assignedDate: "2024-03-12",
    dueDate: "2024-04-12",
    status: "Pending",
    priority: "Low",
    module: "Location Maintenance",
  },
];

const statusColors: Record<WorkItem["status"], string> = {
  Pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
  "In Progress": "bg-blue-100 text-blue-800 border-blue-300",
  Overdue: "bg-red-100 text-red-800 border-red-300",
  Completed: "bg-green-100 text-green-800 border-green-300",
};

const priorityColors: Record<WorkItem["priority"], string> = {
  High: "text-red-600 font-semibold",
  Medium: "text-amber-600 font-medium",
  Low: "text-green-600",
};

export default function MyWorkitemsPage() {
  const [filter, setFilter] = useState<string>("All");
  const [search, setSearch] = useState("");

  const statuses = ["All", "Pending", "In Progress", "Overdue", "Completed"];

  const filtered = workItems.filter((item) => {
    const matchesStatus = filter === "All" || item.status === filter;
    const matchesSearch =
      search === "" ||
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.id.toLowerCase().includes(search.toLowerCase()) ||
      item.type.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const counts = {
    Pending: workItems.filter((i) => i.status === "Pending").length,
    "In Progress": workItems.filter((i) => i.status === "In Progress").length,
    Overdue: workItems.filter((i) => i.status === "Overdue").length,
    Completed: workItems.filter((i) => i.status === "Completed").length,
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#003366]">My Workitems</h1>
        <p className="text-gray-500 text-sm mt-1">
          View and manage all tasks and actions assigned to you across EHS modules.
        </p>
      </div>

      {/* Application launch banner */}
      <div className="mb-6 bg-[#003366] text-white rounded-lg p-4 flex items-center justify-between shadow">
        <div>
          <div className="font-semibold text-sm">EHS Application Portal</div>
          <div className="text-blue-200 text-xs mt-0.5">
            Access the full EHS application suite for detailed workflows and reporting.
          </div>
        </div>
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); alert("Launching EHS Application..."); }}
          className="ml-6 bg-white text-[#003366] font-semibold text-sm px-5 py-2 rounded hover:bg-blue-50 transition-colors whitespace-nowrap"
        >
          Click here to launch application →
        </a>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Overdue", count: counts["Overdue"], color: "bg-red-50 border-red-200 text-red-700" },
          { label: "Pending", count: counts["Pending"], color: "bg-yellow-50 border-yellow-200 text-yellow-700" },
          { label: "In Progress", count: counts["In Progress"], color: "bg-blue-50 border-blue-200 text-blue-700" },
          { label: "Completed", count: counts["Completed"], color: "bg-green-50 border-green-200 text-green-700" },
        ].map((s) => (
          <button
            key={s.label}
            onClick={() => setFilter(filter === s.label ? "All" : s.label)}
            className={`rounded-lg border p-4 text-left transition-all hover:shadow-md ${s.color} ${filter === s.label ? "ring-2 ring-offset-1 ring-blue-400" : ""}`}
          >
            <div className="text-3xl font-bold">{s.count}</div>
            <div className="text-xs mt-1 font-medium">{s.label}</div>
          </button>
        ))}
      </div>

      {/* Filters & search */}
      <div className="flex items-center gap-3 mb-4">
        <input
          type="text"
          placeholder="Search by ID, title, or type..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 max-w-sm border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <div className="flex gap-1">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded text-sm transition-colors ${
                filter === s
                  ? "bg-[#003366] text-white"
                  : "bg-white border border-gray-300 text-gray-600 hover:bg-gray-50"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Work items table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#003366] text-white text-left">
              <th className="px-4 py-3 font-medium">Work Item ID</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Module</th>
              <th className="px-4 py-3 font-medium">Priority</th>
              <th className="px-4 py-3 font-medium">Due Date</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-8 text-center text-gray-400">
                  No work items match your filter.
                </td>
              </tr>
            ) : (
              filtered.map((item, idx) => (
                <tr
                  key={item.id}
                  className={`border-t border-gray-100 hover:bg-blue-50 transition-colors ${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                  }`}
                >
                  <td className="px-4 py-3 font-mono text-xs text-blue-700 font-medium">{item.id}</td>
                  <td className="px-4 py-3 text-gray-600">{item.type}</td>
                  <td className="px-4 py-3 text-gray-800 max-w-xs">{item.title}</td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{item.module}</td>
                  <td className={`px-4 py-3 text-xs ${priorityColors[item.priority]}`}>
                    {item.priority}
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    <span className={item.status === "Overdue" ? "text-red-600 font-medium" : ""}>
                      {item.dueDate}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded border text-xs font-medium ${statusColors[item.status]}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button className="text-blue-600 hover:underline text-xs font-medium">
                      Open
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 text-xs text-gray-500">
          Showing {filtered.length} of {workItems.length} work items
        </div>
      </div>
    </div>
  );
}
