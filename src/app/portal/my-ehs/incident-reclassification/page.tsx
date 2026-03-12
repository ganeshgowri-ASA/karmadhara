"use client";

import { useState } from "react";

export default function IncidentReclassificationPage() {
  const [form, setForm] = useState({
    incidentId: "",
    currentClass: "",
    newClass: "",
    reason: "",
    approver: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="p-4">
      <div className="bg-white border border-gray-200 rounded shadow-sm">
        <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t">
          Incident Reclassification
        </div>
        <div className="p-4">
          {submitted && (
            <div className="mb-3 bg-green-50 border border-green-200 text-green-700 text-xs px-3 py-2 rounded">
              ✓ Reclassification request submitted. Pending approval.
            </div>
          )}
          <p className="text-xs text-gray-500 mb-4">
            Use this form to request reclassification of an existing incident. All reclassifications require approval.
          </p>
          <form onSubmit={handleSubmit} className="space-y-3 max-w-lg">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Incident ID *</label>
              <input type="text" value={form.incidentId} onChange={(e) => setForm({ ...form, incidentId: e.target.value })} placeholder="e.g. INC-EWPL-0247" className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399]" required />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Current Classification *</label>
              <select value={form.currentClass} onChange={(e) => setForm({ ...form, currentClass: e.target.value })} className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399]" required>
                <option value="">Select current classification</option>
                <option>Near Miss</option>
                <option>Unsafe Act</option>
                <option>First Aid</option>
                <option>Medical Treatment</option>
                <option>Lost Time Injury</option>
                <option>Fatality</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">New Classification *</label>
              <select value={form.newClass} onChange={(e) => setForm({ ...form, newClass: e.target.value })} className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399]" required>
                <option value="">Select new classification</option>
                <option>Near Miss</option>
                <option>Unsafe Act</option>
                <option>First Aid</option>
                <option>Medical Treatment</option>
                <option>Lost Time Injury</option>
                <option>Fatality</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Reason for Reclassification *</label>
              <textarea value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} rows={3} placeholder="Explain why reclassification is needed..." className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399] resize-none" required />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Approving Authority *</label>
              <input type="text" value={form.approver} onChange={(e) => setForm({ ...form, approver: e.target.value })} placeholder="Name of approver" className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:outline-none focus:border-[#003399]" required />
            </div>
            <div className="flex gap-2 pt-2">
              <button type="submit" className="px-4 py-1.5 bg-[#003399] text-white text-xs rounded hover:bg-[#0044CC]">Submit Request</button>
              <button type="reset" onClick={() => setForm({ incidentId: "", currentClass: "", newClass: "", reason: "", approver: "" })} className="px-4 py-1.5 bg-gray-200 text-gray-700 text-xs rounded hover:bg-gray-300">Reset</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
