"use client";

import { useState } from "react";

interface ApprovalTask {
  id: string;
  subject: string;
  escalated: boolean;
  sentDate: string;
  attachments: number;
  dueDate: string;
  status: "New" | "In Progress" | "Completed";
}

const mockTasks: ApprovalTask[] = [
  {
    id: "T001",
    subject: "Purchase Order Approval - Raw Materials Q1",
    escalated: false,
    sentDate: "2024-03-10",
    attachments: 2,
    dueDate: "2024-03-15",
    status: "New",
  },
  {
    id: "T002",
    subject: "Leave Request - Rajesh Kumar (10 days)",
    escalated: true,
    sentDate: "2024-03-08",
    attachments: 1,
    dueDate: "2024-03-12",
    status: "In Progress",
  },
  {
    id: "T003",
    subject: "Capital Expenditure Approval - Plant Maintenance",
    escalated: false,
    sentDate: "2024-03-09",
    attachments: 3,
    dueDate: "2024-03-14",
    status: "New",
  },
  {
    id: "T004",
    subject: "EHS Incident Report Review - Junction B Safety",
    escalated: true,
    sentDate: "2024-03-07",
    attachments: 0,
    dueDate: "2024-03-11",
    status: "In Progress",
  },
  {
    id: "T005",
    subject: "Vendor Invoice Approval - TechServ Solutions",
    escalated: false,
    sentDate: "2024-03-11",
    attachments: 1,
    dueDate: "2024-03-18",
    status: "New",
  },
];

export default function ApprovalsPage() {
  const [statusFilter, setStatusFilter] = useState("New and In Progress");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [sortCol, setSortCol] = useState<"sentDate" | "dueDate">("sentDate");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = mockTasks
    .filter((t) => {
      if (statusFilter === "All") return true;
      if (statusFilter === "New and In Progress")
        return t.status === "New" || t.status === "In Progress";
      return t.status === statusFilter;
    })
    .sort((a, b) => {
      const va = a[sortCol];
      const vb = b[sortCol];
      const cmp = va.localeCompare(vb);
      return sortDir === "asc" ? cmp : -cmp;
    });

  const handleSort = (col: "sentDate" | "dueDate") => {
    if (sortCol === col) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else {
      setSortCol(col);
      setSortDir("asc");
    }
  };

  const sortIcon = (col: "sentDate" | "dueDate") => {
    if (sortCol !== col) return " ⇅";
    return sortDir === "asc" ? " ↑" : " ↓";
  };

  const selectedTask = mockTasks.find((t) => t.id === selected);

  return (
    <div className="p-4">
      {/* Title */}
      <div className="bg-white border border-gray-200 rounded shadow-sm mb-3">
        <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t">
          Universal Worklist (UWL) - My Approvals
        </div>

        {/* Toolbar */}
        <div className="p-2 border-b border-gray-200 flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1">
            <label className="text-xs text-gray-600">Status:</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:border-[#003399]"
            >
              <option>New and In Progress</option>
              <option>All</option>
              <option>New</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>
          <div className="flex items-center gap-1">
            <label className="text-xs text-gray-600">Category:</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:border-[#003399]"
            >
              <option>All</option>
              <option>Approval</option>
              <option>Notification</option>
              <option>Alert</option>
            </select>
          </div>
          <div className="flex items-center gap-1 ml-auto">
            <button className="px-2 py-1 text-xs border border-gray-300 bg-white hover:bg-gray-50 rounded">
              + Create Task
            </button>
            <button className="px-2 py-1 text-xs border border-gray-300 bg-white hover:bg-gray-50 rounded">
              ↻ Refresh
            </button>
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className={`px-2 py-1 text-xs border rounded ${showAdvanced ? "bg-[#003399] text-white border-[#003399]" : "border-gray-300 bg-white hover:bg-gray-50"}`}
            >
              Advanced Filter
            </button>
            <button
              onClick={() => setShowPreview(!showPreview)}
              className={`px-2 py-1 text-xs border rounded ${showPreview ? "bg-[#003399] text-white border-[#003399]" : "border-gray-300 bg-white hover:bg-gray-50"}`}
            >
              Preview
            </button>
          </div>
        </div>

        {/* Advanced Filter (collapsible) */}
        {showAdvanced && (
          <div className="p-3 bg-gray-50 border-b border-gray-200 flex gap-3 flex-wrap text-xs">
            <div className="flex items-center gap-1">
              <label className="text-gray-600">Priority:</label>
              <select className="border border-gray-300 rounded px-2 py-1">
                <option>All</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
            <div className="flex items-center gap-1">
              <label className="text-gray-600">From Date:</label>
              <input type="date" className="border border-gray-300 rounded px-2 py-1" />
            </div>
            <div className="flex items-center gap-1">
              <label className="text-gray-600">To Date:</label>
              <input type="date" className="border border-gray-300 rounded px-2 py-1" />
            </div>
            <button className="px-3 py-1 bg-[#003399] text-white rounded hover:bg-[#0044CC]">Apply</button>
          </div>
        )}

        {/* Table */}
        <div className={showPreview ? "flex" : ""}>
          <div className={showPreview ? "flex-1 overflow-auto" : "overflow-auto"}>
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-[#E8EEF8] text-gray-700 border-b border-gray-300">
                  <th className="px-3 py-2 text-left font-semibold w-8">
                    <input type="checkbox" className="rounded" />
                  </th>
                  <th className="px-3 py-2 text-left font-semibold">Subject</th>
                  <th className="px-3 py-2 text-center font-semibold w-12">
                    <span title="Escalated">!</span>
                  </th>
                  <th
                    className="px-3 py-2 text-left font-semibold cursor-pointer hover:bg-[#D0DBF0] select-none"
                    onClick={() => handleSort("sentDate")}
                  >
                    Sent Date{sortIcon("sentDate")}
                  </th>
                  <th className="px-3 py-2 text-center font-semibold w-12">
                    <span title="Attachments">📎</span>
                  </th>
                  <th
                    className="px-3 py-2 text-left font-semibold cursor-pointer hover:bg-[#D0DBF0] select-none"
                    onClick={() => handleSort("dueDate")}
                  >
                    Due Date{sortIcon("dueDate")}
                  </th>
                  <th className="px-3 py-2 text-left font-semibold">Status</th>
                  <th className="px-3 py-2 text-left font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((task, i) => (
                  <tr
                    key={task.id}
                    className={`border-b border-gray-100 hover:bg-blue-50 cursor-pointer ${selected === task.id ? "bg-blue-100" : i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
                    onClick={() => setSelected(task.id === selected ? null : task.id)}
                  >
                    <td className="px-3 py-2">
                      <input type="checkbox" className="rounded" onClick={(e) => e.stopPropagation()} />
                    </td>
                    <td className="px-3 py-2">
                      <span className="text-[#003399] hover:underline">{task.subject}</span>
                    </td>
                    <td className="px-3 py-2 text-center">
                      {task.escalated && (
                        <span className="text-red-600 font-bold" title="Escalated">!</span>
                      )}
                    </td>
                    <td className="px-3 py-2 text-gray-600">{task.sentDate}</td>
                    <td className="px-3 py-2 text-center text-gray-500">
                      {task.attachments > 0 ? `📎 ${task.attachments}` : ""}
                    </td>
                    <td className={`px-3 py-2 ${new Date(task.dueDate) < new Date() ? "text-red-600 font-medium" : "text-gray-600"}`}>
                      {task.dueDate}
                    </td>
                    <td className="px-3 py-2">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        task.status === "New" ? "bg-blue-100 text-blue-700" :
                        task.status === "In Progress" ? "bg-yellow-100 text-yellow-700" :
                        "bg-green-100 text-green-700"
                      }`}>
                        {task.status}
                      </span>
                    </td>
                    <td className="px-3 py-2">
                      <button className="text-[#003399] hover:underline text-xs">Approve</button>
                      <span className="text-gray-300 mx-1">|</span>
                      <button className="text-red-600 hover:underline text-xs">Reject</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-8 text-gray-400 text-xs">No tasks found.</div>
            )}
          </div>

          {/* Preview Panel */}
          {showPreview && selectedTask && (
            <div className="w-64 border-l border-gray-200 p-3 bg-[#F5F8FF]">
              <div className="text-xs font-bold text-[#003399] mb-2">Task Preview</div>
              <div className="space-y-2 text-xs">
                <div><span className="text-gray-500">ID:</span> {selectedTask.id}</div>
                <div><span className="text-gray-500">Subject:</span> <br /><span className="font-medium">{selectedTask.subject}</span></div>
                <div><span className="text-gray-500">Status:</span> {selectedTask.status}</div>
                <div><span className="text-gray-500">Sent:</span> {selectedTask.sentDate}</div>
                <div><span className="text-gray-500">Due:</span> {selectedTask.dueDate}</div>
                <div><span className="text-gray-500">Escalated:</span> {selectedTask.escalated ? "Yes" : "No"}</div>
                <div><span className="text-gray-500">Attachments:</span> {selectedTask.attachments}</div>
                <div className="flex gap-1 pt-2">
                  <button className="flex-1 py-1 bg-[#003399] text-white rounded text-xs">Approve</button>
                  <button className="flex-1 py-1 bg-red-600 text-white rounded text-xs">Reject</button>
                </div>
              </div>
            </div>
          )}
          {showPreview && !selectedTask && (
            <div className="w-64 border-l border-gray-200 p-3 bg-[#F5F8FF] flex items-center justify-center">
              <p className="text-xs text-gray-400">Select a task to preview</p>
            </div>
          )}
        </div>
      </div>

      <div className="text-xs text-gray-500">
        Showing {filtered.length} of {mockTasks.length} tasks
      </div>
    </div>
  );
}
