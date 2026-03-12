"use client";
import { useState } from "react";

type LocationRecord = {
  id: string;
  site: string;
  area: string;
  subLocation: string;
  locationType: string;
  description: string;
  active: boolean;
  createdBy: string;
  createdDate: string;
};

const initialLocations: LocationRecord[] = [
  { id: "LOC-001", site: "Site A", area: "Production", subLocation: "Production Line 1", locationType: "Work Area", description: "Main production floor, Line 1 assembly operations", active: true, createdBy: "Admin", createdDate: "2023-01-10" },
  { id: "LOC-002", site: "Site A", area: "Warehouse", subLocation: "Goods In / Out Zone", locationType: "Storage Area", description: "Receiving and dispatch area, forklift zone", active: true, createdBy: "Admin", createdDate: "2023-01-10" },
  { id: "LOC-003", site: "Site A", area: "Maintenance", subLocation: "Maintenance Bay 1", locationType: "Workshop", description: "Heavy machinery maintenance and repair bay", active: true, createdBy: "J. Smith", createdDate: "2023-03-15" },
  { id: "LOC-004", site: "Site A", area: "Maintenance", subLocation: "Maintenance Bay 2", locationType: "Workshop", description: "Light equipment and tool maintenance", active: true, createdBy: "J. Smith", createdDate: "2023-03-15" },
  { id: "LOC-005", site: "Site B", area: "Production", subLocation: "Coating Line 3", locationType: "Work Area", description: "Chemical coating process area, restricted access", active: true, createdBy: "A. Chen", createdDate: "2023-04-20" },
  { id: "LOC-006", site: "Site B", area: "Assembly", subLocation: "Assembly Hall B", locationType: "Work Area", description: "Final assembly and quality inspection area", active: true, createdBy: "S. Kumar", createdDate: "2023-04-20" },
  { id: "LOC-007", site: "Site C", area: "Utility", subLocation: "Compressor Room", locationType: "Equipment Room", description: "High-pressure compressor units, restricted access", active: true, createdBy: "M. Ali", createdDate: "2023-06-01" },
  { id: "LOC-008", site: "Site C", area: "Electrical", subLocation: "Switchroom E1", locationType: "Electrical Zone", description: "Main switchroom, electrical isolation zone", active: true, createdBy: "M. Ali", createdDate: "2023-06-01" },
  { id: "LOC-009", site: "Site A", area: "Admin", subLocation: "Cafeteria", locationType: "Common Area", description: "Employee dining and rest area", active: true, createdBy: "Admin", createdDate: "2023-01-10" },
  { id: "LOC-010", site: "Site A", area: "Tank Farm", subLocation: "Tank T-201", locationType: "Hazardous Zone", description: "Chemical storage tank — ATEX Zone 1", active: false, createdBy: "R. Patel", createdDate: "2023-08-15" },
];

const locationTypes = ["Work Area", "Storage Area", "Workshop", "Equipment Room", "Electrical Zone", "Common Area", "Hazardous Zone", "Office", "External"];
const sites = ["Site A", "Site B", "Site C", "Site D"];

type FormMode = "add" | "edit" | null;

const emptyForm = { site: "Site A", area: "", subLocation: "", locationType: "Work Area", description: "", active: true };

export default function LocationMaintenancePage() {
  const [locations, setLocations] = useState(initialLocations);
  const [formMode, setFormMode] = useState<FormMode>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ ...emptyForm });
  const [search, setSearch] = useState("");
  const [siteFilter, setSiteFilter] = useState("All");
  const [successMsg, setSuccessMsg] = useState("");

  const filtered = locations.filter((l) => {
    const matchSite = siteFilter === "All" || l.site === siteFilter;
    const matchSearch =
      search === "" ||
      l.subLocation.toLowerCase().includes(search.toLowerCase()) ||
      l.area.toLowerCase().includes(search.toLowerCase()) ||
      l.id.toLowerCase().includes(search.toLowerCase());
    return matchSite && matchSearch;
  });

  function openAdd() {
    setForm({ ...emptyForm });
    setEditId(null);
    setFormMode("add");
  }

  function openEdit(loc: LocationRecord) {
    setForm({ site: loc.site, area: loc.area, subLocation: loc.subLocation, locationType: loc.locationType, description: loc.description, active: loc.active });
    setEditId(loc.id);
    setFormMode("edit");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (formMode === "add") {
      const newLoc: LocationRecord = {
        id: `LOC-${String(locations.length + 1).padStart(3, "0")}`,
        ...form,
        createdBy: "John Smith",
        createdDate: new Date().toISOString().split("T")[0],
      };
      setLocations([...locations, newLoc]);
      setSuccessMsg(`Location "${form.subLocation}" added successfully.`);
    } else if (formMode === "edit" && editId) {
      setLocations(locations.map((l) => l.id === editId ? { ...l, ...form } : l));
      setSuccessMsg(`Location "${form.subLocation}" updated successfully.`);
    }
    setFormMode(null);
    setTimeout(() => setSuccessMsg(""), 4000);
  }

  function toggleActive(id: string) {
    setLocations(locations.map((l) => l.id === id ? { ...l, active: !l.active } : l));
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#003366]">Location Maintenance</h1>
        <p className="text-gray-500 text-sm mt-1">
          Manage site locations, work areas, and sub-locations used across EHS modules.
        </p>
      </div>

      {successMsg && (
        <div className="mb-4 p-3 bg-green-50 border border-green-300 text-green-800 rounded-lg text-sm flex items-center gap-2">
          <span className="text-green-600">✓</span> {successMsg}
        </div>
      )}

      {/* Summary */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        {[
          { label: "Total Locations", value: locations.length, color: "bg-[#003366] text-white" },
          { label: "Active", value: locations.filter((l) => l.active).length, color: "bg-green-600 text-white" },
          { label: "Inactive", value: locations.filter((l) => !l.active).length, color: "bg-gray-500 text-white" },
          { label: "Sites Configured", value: [...new Set(locations.map((l) => l.site))].length, color: "bg-blue-600 text-white" },
        ].map((s) => (
          <div key={s.label} className={`${s.color} rounded-xl p-4 shadow-md`}>
            <div className="text-3xl font-bold">{s.value}</div>
            <div className="text-xs font-medium mt-1 opacity-90">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Add/Edit form */}
      {formMode && (
        <div className="mb-6 bg-white border border-blue-200 rounded-lg shadow-sm">
          <div className="flex items-center justify-between px-5 py-3 bg-[#003366] text-white rounded-t-lg">
            <h2 className="font-semibold text-sm">
              {formMode === "add" ? "Add New Location" : `Edit Location — ${editId}`}
            </h2>
            <button onClick={() => setFormMode(null)} className="text-blue-200 hover:text-white text-lg">×</button>
          </div>
          <form onSubmit={handleSubmit} className="p-5 grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Site *</label>
              <select
                value={form.site}
                onChange={(e) => setForm({ ...form, site: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              >
                {sites.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Area *</label>
              <input
                type="text"
                value={form.area}
                onChange={(e) => setForm({ ...form, area: e.target.value })}
                placeholder="e.g. Production, Warehouse"
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Sub-Location / Name *</label>
              <input
                type="text"
                value={form.subLocation}
                onChange={(e) => setForm({ ...form, subLocation: e.target.value })}
                placeholder="e.g. Production Line 1"
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Location Type *</label>
              <select
                value={form.locationType}
                onChange={(e) => setForm({ ...form, locationType: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                {locationTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-medium text-gray-700 mb-1">Description</label>
              <input
                type="text"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Brief description of this location"
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="active"
                checked={form.active}
                onChange={(e) => setForm({ ...form, active: e.target.checked })}
                className="w-4 h-4 accent-blue-600"
              />
              <label htmlFor="active" className="text-sm text-gray-700">Active</label>
            </div>
            <div className="col-span-3 flex justify-end gap-3 pt-2 border-t border-gray-100 mt-2">
              <button type="button" onClick={() => setFormMode(null)} className="px-5 py-2 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50">
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 text-sm bg-[#003366] text-white rounded hover:bg-blue-800 font-medium">
                {formMode === "add" ? "Add Location" : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Table controls */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Search locations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 w-56"
          />
          <div className="flex gap-1">
            {["All", ...sites].map((s) => (
              <button
                key={s}
                onClick={() => setSiteFilter(s)}
                className={`px-3 py-1.5 rounded text-xs transition-colors ${siteFilter === s ? "bg-[#003366] text-white" : "bg-white border border-gray-300 text-gray-600 hover:bg-gray-50"}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2 bg-[#003366] text-white text-sm rounded hover:bg-blue-800 font-medium shadow-sm"
        >
          + Add Location
        </button>
      </div>

      {/* Locations table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#003366] text-white text-left text-xs">
              <th className="px-4 py-3 font-medium">Location ID</th>
              <th className="px-4 py-3 font-medium">Site</th>
              <th className="px-4 py-3 font-medium">Area</th>
              <th className="px-4 py-3 font-medium">Sub-Location</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Description</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((loc, idx) => (
              <tr key={loc.id} className={`border-t border-gray-100 hover:bg-blue-50 transition-colors ${idx % 2 === 0 ? "" : "bg-gray-50/50"}`}>
                <td className="px-4 py-3 font-mono text-xs text-blue-700 font-medium">{loc.id}</td>
                <td className="px-4 py-3 text-gray-700 text-xs font-medium">{loc.site}</td>
                <td className="px-4 py-3 text-gray-600 text-xs">{loc.area}</td>
                <td className="px-4 py-3 text-gray-800 text-xs">{loc.subLocation}</td>
                <td className="px-4 py-3 text-xs">
                  <span className="bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded text-xs">{loc.locationType}</span>
                </td>
                <td className="px-4 py-3 text-gray-500 text-xs max-w-xs truncate" title={loc.description}>{loc.description}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => toggleActive(loc.id)}
                    className={`px-2 py-0.5 rounded border text-xs font-medium transition-colors ${loc.active ? "bg-green-100 text-green-800 border-green-300 hover:bg-green-200" : "bg-gray-100 text-gray-600 border-gray-300 hover:bg-gray-200"}`}
                  >
                    {loc.active ? "Active" : "Inactive"}
                  </button>
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => openEdit(loc)}
                    className="text-blue-600 hover:underline text-xs font-medium mr-3"
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="px-4 py-3 bg-gray-50 border-t text-xs text-gray-500">
          {filtered.length} of {locations.length} locations
        </div>
      </div>
    </div>
  );
}
