"use client";

import { useState } from "react";

const navItems = [
  "Report Event",
  "My Incidents",
  "Team Incidents",
  "Near Miss Reports",
  "Safety Observations",
  "EHS Calendar",
  "Safety Metrics",
  "Training Records",
];

export default function HealthSafetyPage() {
  const [activeNav, setActiveNav] = useState("Report Event");
  const [formData, setFormData] = useState({
    eventType: "",
    location: "",
    date: "",
    time: "",
    description: "",
    severity: "",
    witnesses: "",
    immediateAction: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="p-4 flex gap-4">
      {/* Left Nav */}
      <div className="w-44 flex-shrink-0">
        <div className="bg-white border border-gray-200 rounded shadow-sm">
          <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t">
            Health & Safety
          </div>
          <div className="p-1">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => setActiveNav(item)}
                className={`w-full text-left px-2 py-1.5 text-xs rounded ${activeNav === item ? "bg-[#003399] text-white font-semibold" : "text-gray-700 hover:bg-gray-100"}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1">
        {activeNav === "Report Event" ? (
          <div className="bg-white border border-gray-200 rounded shadow-sm">
            <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t">
              Report Safety Event
            </div>
            <div className="p-4">
              {submitted && (
                <div className="mb-3 bg-green-50 border border-green-200 text-green-700 text-xs px-3 py-2 rounded">
                  ✓ Event reported successfully. Reference ID: EHS-{Date.now().toString().slice(-6)}
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Event Type *</label>
                    <select
                      value={formData.eventType}
                      onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                      className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399]"
                      required
                    >
                      <option value="">Select Event Type</option>
                      <option>Near Miss</option>
                      <option>Unsafe Act</option>
                      <option>Unsafe Condition</option>
                      <option>First Aid</option>
                      <option>Medical Treatment</option>
                      <option>Lost Time Injury</option>
                      <option>Fatality</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Severity *</label>
                    <select
                      value={formData.severity}
                      onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                      className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399]"
                      required
                    >
                      <option value="">Select Severity</option>
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                      <option>Critical</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Date of Incident *</label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Time of Incident *</label>
                    <input
                      type="time"
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399]"
                      required
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-gray-700 mb-1">Location *</label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="Building/Area/Department"
                      className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399]"
                      required
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-medium text-gray-700 mb-1">Event Description *</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Describe what happened..."
                      rows={3}
                      className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399] resize-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Witnesses</label>
                    <input
                      type="text"
                      value={formData.witnesses}
                      onChange={(e) => setFormData({ ...formData, witnesses: e.target.value })}
                      placeholder="Names of witnesses"
                      className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Immediate Action Taken</label>
                    <input
                      type="text"
                      value={formData.immediateAction}
                      onChange={(e) => setFormData({ ...formData, immediateAction: e.target.value })}
                      placeholder="Steps taken immediately"
                      className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399]"
                    />
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <button type="submit" className="px-4 py-1.5 bg-[#003399] text-white text-xs rounded hover:bg-[#0044CC]">
                    Submit Report
                  </button>
                  <button type="reset" onClick={() => setFormData({ eventType: "", location: "", date: "", time: "", description: "", severity: "", witnesses: "", immediateAction: "" })} className="px-4 py-1.5 bg-gray-200 text-gray-700 text-xs rounded hover:bg-gray-300">
                    Reset
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded shadow-sm">
            <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t">
              {activeNav}
            </div>
            <div className="p-8 text-center text-gray-400 text-sm">
              {activeNav} content is under construction
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
