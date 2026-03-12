"use client";

import { useState } from "react";

interface Location {
  id: string;
  name: string;
  type: string;
  plant: string;
  status: "Active" | "Inactive";
}

const mockLocations: Location[] = [
  { id: "LOC001", name: "Plant A - Block 1", type: "Production Area", plant: "EWPL", status: "Active" },
  { id: "LOC002", name: "Storage Warehouse B", type: "Storage", plant: "RP2", status: "Active" },
  { id: "LOC003", name: "Control Room - Unit 3", type: "Control Room", plant: "EWPL", status: "Active" },
  { id: "LOC004", name: "Chemical Lab", type: "Laboratory", plant: "RP2", status: "Inactive" },
  { id: "LOC005", name: "Loading Dock", type: "Logistics", plant: "EWPL", status: "Active" },
];

export default function LocationMaintenancePage() {
  const [locations, setLocations] = useState(mockLocations);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", type: "", plant: "", status: "Active" as "Active" | "Inactive" });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newLoc: Location = {
      id: `LOC${String(locations.length + 1).padStart(3, "0")}`,
      ...form,
      status: form.status as "Active" | "Inactive",
    };
    setLocations([...locations, newLoc]);
    setForm({ name: "", type: "", plant: "", status: "Active" });
    setShowForm(false);
  };

  return (
    <div className="p-4 space-y-3">
      <div className="bg-white border border-gray-200 rounded shadow-sm">
        <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t flex items-center justify-between">
          <span>Location Maintenance</span>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-2 py-0.5 bg-white text-[#003399] rounded text-xs font-medium hover:bg-blue-50"
          >
            + Add Location
          </button>
        </div>

        {showForm && (
          <div className="p-3 bg-blue-50 border-b border-gray-200">
            <form onSubmit={handleAdd} className="flex flex-wrap gap-2 items-end">
              <div>
                <label className="block text-xs text-gray-600 mb-0.5">Name *</label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border border-gray-300 rounded px-2 py-1 text-xs w-40 focus:outline-none focus:border-[#003399]" required />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-0.5">Type *</label>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:border-[#003399]" required>
                  <option value="">Select</option>
                  <option>Production Area</option>
                  <option>Storage</option>
                  <option>Control Room</option>
                  <option>Laboratory</option>
                  <option>Logistics</option>
                  <option>Office</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-0.5">Plant *</label>
                <select value={form.plant} onChange={(e) => setForm({ ...form, plant: e.target.value })} className="border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:border-[#003399]" required>
                  <option value="">Select</option>
                  <option>EWPL</option>
                  <option>RP2</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-0.5">Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as "Active" | "Inactive" })} className="border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:border-[#003399]">
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
              <button type="submit" className="px-3 py-1 bg-[#003399] text-white text-xs rounded hover:bg-[#0044CC]">Save</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded hover:bg-gray-300">Cancel</button>
            </form>
          </div>
        )}

        <table className="w-full text-xs">
          <thead>
            <tr className="bg-[#E8EEF8] text-gray-700 border-b border-gray-200">
              <th className="px-3 py-2 text-left font-semibold">Location ID</th>
              <th className="px-3 py-2 text-left font-semibold">Name</th>
              <th className="px-3 py-2 text-left font-semibold">Type</th>
              <th className="px-3 py-2 text-left font-semibold">Plant</th>
              <th className="px-3 py-2 text-left font-semibold">Status</th>
              <th className="px-3 py-2 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {locations.map((loc, i) => (
              <tr key={loc.id} className={`border-b border-gray-100 hover:bg-blue-50 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                <td className="px-3 py-2 text-[#003399] font-medium">{loc.id}</td>
                <td className="px-3 py-2">{loc.name}</td>
                <td className="px-3 py-2 text-gray-600">{loc.type}</td>
                <td className="px-3 py-2">{loc.plant}</td>
                <td className="px-3 py-2">
                  <span className={`px-2 py-0.5 rounded text-xs ${loc.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>{loc.status}</span>
                </td>
                <td className="px-3 py-2">
                  <button className="text-[#003399] hover:underline text-xs mr-2">Edit</button>
                  <button className="text-red-500 hover:underline text-xs">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
