"use client";

import { useState } from "react";

const lfis = [
  { id: "LFI-2024-001", title: "Lessons Learned from Chemical Spill Incident", date: "2024-02-15", severity: "High", dept: "Chemical Processing" },
  { id: "LFI-2024-002", title: "Fall Prevention - Updated Safety Protocol", date: "2024-02-20", severity: "Critical", dept: "Maintenance" },
  { id: "LFI-2024-003", title: "Lock-Out Tag-Out (LOTO) Best Practices", date: "2024-03-01", severity: "Medium", dept: "Electrical" },
  { id: "LFI-2024-004", title: "Confined Space Entry Improvements", date: "2024-03-05", severity: "High", dept: "Operations" },
];

export default function InternalLFIPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [form, setForm] = useState({ title: "", date: "", severity: "", dept: "", description: "" });
  const [showCreate, setShowCreate] = useState(false);

  return (
    <div className="p-4 space-y-3">
      <div className="bg-white border border-gray-200 rounded shadow-sm">
        <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t flex items-center justify-between">
          <span>Internal Learnings from Incidents (LFI)</span>
          <button onClick={() => setShowCreate(!showCreate)} className="px-2 py-0.5 bg-white text-[#003399] rounded text-xs font-medium hover:bg-blue-50">
            + Create LFI
          </button>
        </div>

        {showCreate && (
          <div className="p-3 bg-blue-50 border-b border-gray-200">
            <div className="text-xs font-semibold text-gray-700 mb-2">New Learning from Incident</div>
            <div className="grid grid-cols-2 gap-2">
              <div className="col-span-2">
                <label className="block text-xs text-gray-600 mb-0.5">LFI Title *</label>
                <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:border-[#003399]" required />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-0.5">Date *</label>
                <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:border-[#003399]" />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-0.5">Severity</label>
                <select value={form.severity} onChange={(e) => setForm({ ...form, severity: e.target.value })} className="w-full border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:border-[#003399]">
                  <option value="">Select</option>
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-0.5">Department</label>
                <input type="text" value={form.dept} onChange={(e) => setForm({ ...form, dept: e.target.value })} className="w-full border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:border-[#003399]" />
              </div>
              <div className="col-span-2">
                <label className="block text-xs text-gray-600 mb-0.5">Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="w-full border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:border-[#003399] resize-none" />
              </div>
            </div>
            <div className="flex gap-2 mt-2">
              <button className="px-3 py-1 bg-[#003399] text-white text-xs rounded hover:bg-[#0044CC]">Save</button>
              <button onClick={() => setShowCreate(false)} className="px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded hover:bg-gray-300">Cancel</button>
            </div>
          </div>
        )}

        <table className="w-full text-xs">
          <thead>
            <tr className="bg-[#E8EEF8] text-gray-700 border-b border-gray-200">
              <th className="px-3 py-2 text-left font-semibold">LFI ID</th>
              <th className="px-3 py-2 text-left font-semibold">Title</th>
              <th className="px-3 py-2 text-left font-semibold">Date</th>
              <th className="px-3 py-2 text-left font-semibold">Severity</th>
              <th className="px-3 py-2 text-left font-semibold">Department</th>
            </tr>
          </thead>
          <tbody>
            {lfis.map((lfi, i) => (
              <tr
                key={lfi.id}
                onClick={() => setSelected(selected === lfi.id ? null : lfi.id)}
                className={`border-b border-gray-100 cursor-pointer ${selected === lfi.id ? "bg-blue-100" : i % 2 === 0 ? "bg-white hover:bg-blue-50" : "bg-gray-50 hover:bg-blue-50"}`}
              >
                <td className="px-3 py-2 text-[#003399] font-medium">{lfi.id}</td>
                <td className="px-3 py-2">{lfi.title}</td>
                <td className="px-3 py-2 text-gray-500">{lfi.date}</td>
                <td className="px-3 py-2">
                  <span className={`px-1.5 py-0.5 rounded text-xs ${lfi.severity === "Critical" ? "bg-red-100 text-red-700" : lfi.severity === "High" ? "bg-orange-100 text-orange-700" : lfi.severity === "Medium" ? "bg-yellow-100 text-yellow-700" : "bg-gray-100 text-gray-600"}`}>{lfi.severity}</span>
                </td>
                <td className="px-3 py-2 text-gray-600">{lfi.dept}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
