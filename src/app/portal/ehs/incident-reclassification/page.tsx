"use client";
import { useState } from "react";

type Incident = {
  id: string;
  title: string;
  location: string;
  reportedDate: string;
  currentClassification: string;
  reportedBy: string;
  severity: string;
};

const pendingIncidents: Incident[] = [
  { id: "INC-2024-045", title: "Employee slipped on wet floor near cafeteria", location: "Site A - Admin", reportedDate: "2024-03-06", currentClassification: "Near Miss", reportedBy: "T. Williams", severity: "Low" },
  { id: "INC-2024-038", title: "Minor abrasion during equipment handling in workshop", location: "Site A - Maintenance Bay 1", reportedDate: "2024-02-28", currentClassification: "Unsafe Condition", reportedBy: "R. Patel", severity: "Low" },
  { id: "INC-2024-031", title: "Chemical splash on forearm — no injury noted initially", location: "Site B - Coating Line 3", reportedDate: "2024-02-20", currentClassification: "Near Miss", reportedBy: "A. Chen", severity: "Medium" },
  { id: "INC-2024-025", title: "Scaffolding incorrectly erected — noticed during inspection", location: "Site C - Utility", reportedDate: "2024-02-12", currentClassification: "Unsafe Act", reportedBy: "K. Sharma", severity: "High" },
];

const classificationOptions = [
  "Near Miss",
  "Unsafe Act",
  "Unsafe Condition",
  "First Aid",
  "Medical Treatment Injury",
  "Lost Time Injury (LTI)",
  "Property Damage",
  "Environmental Incident",
  "Fire / Explosion",
  "Fatality",
];

const severityOptions = ["Negligible", "Low", "Medium", "High", "Critical"];
const injuryTypeOptions = ["None", "Abrasion/Cut", "Bruise/Contusion", "Strain/Sprain", "Burn", "Eye Injury", "Chemical Exposure", "Fracture", "Other"];
const bodyPartOptions = ["None", "Hand/Fingers", "Foot/Toes", "Arm", "Leg", "Back/Spine", "Eye", "Head", "Torso", "Multiple"];

type ReclassForm = {
  incidentId: string;
  newClassification: string;
  newSeverity: string;
  injuryType: string;
  bodyPart: string;
  daysMedical: string;
  daysLost: string;
  justification: string;
  reviewer: string;
  reviewDate: string;
  notifyReporter: boolean;
};

const emptyForm: ReclassForm = {
  incidentId: "",
  newClassification: "",
  newSeverity: "",
  injuryType: "None",
  bodyPart: "None",
  daysMedical: "",
  daysLost: "",
  justification: "",
  reviewer: "John Smith",
  reviewDate: new Date().toISOString().split("T")[0],
  notifyReporter: true,
};

type HistoryRecord = {
  id: string;
  incidentId: string;
  title: string;
  from: string;
  to: string;
  reclassDate: string;
  reclassBy: string;
  justification: string;
};

const reclassHistory: HistoryRecord[] = [
  { id: "RCLS-2024-007", incidentId: "INC-2024-040", title: "Mild skin irritation after chemical contact", from: "Near Miss", to: "First Aid", reclassDate: "2024-03-08", reclassBy: "J. Smith", justification: "Medical assessment confirmed first aid treatment was administered after initial report." },
  { id: "RCLS-2024-006", incidentId: "INC-2024-033", title: "Ankle twist on uneven surface in parking area", from: "Near Miss", to: "Medical Treatment Injury", reclassDate: "2024-03-01", reclassBy: "J. Smith", justification: "Worker visited clinic 2 days post-incident; prescribed pain relief and 3 days rest." },
  { id: "RCLS-2024-005", incidentId: "INC-2024-022", title: "Spill of cleaning chemical in utility room", from: "Near Miss", to: "Environmental Incident", reclassDate: "2024-02-20", reclassBy: "A. Chen", justification: "Chemical reached floor drain; environmental team confirmed minor impact to stormwater collection." },
];

export default function IncidentReclassificationPage() {
  const [form, setForm] = useState<ReclassForm>({ ...emptyForm });
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [history, setHistory] = useState(reclassHistory);

  function handleSelectIncident(inc: Incident) {
    setSelectedIncident(inc);
    setForm({ ...emptyForm, incidentId: inc.id, newClassification: inc.currentClassification, newSeverity: inc.severity });
    setSubmitted(false);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedIncident) return;
    const newRecord: HistoryRecord = {
      id: `RCLS-2024-${String(history.length + 8).padStart(3, "0")}`,
      incidentId: selectedIncident.id,
      title: selectedIncident.title,
      from: selectedIncident.currentClassification,
      to: form.newClassification,
      reclassDate: form.reviewDate,
      reclassBy: form.reviewer,
      justification: form.justification,
    };
    setHistory([newRecord, ...history]);
    setSubmitted(true);
    setSelectedIncident(null);
    setForm({ ...emptyForm });
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#003366]">Incident Reclassification</h1>
        <p className="text-gray-500 text-sm mt-1">
          Review and re-categorize submitted incident reports based on updated information or medical outcomes.
        </p>
      </div>

      {submitted && (
        <div className="mb-4 p-3 bg-green-50 border border-green-300 text-green-800 rounded-lg text-sm flex items-center gap-2">
          <span className="text-green-600">✓</span> Reclassification submitted successfully. The record has been updated and relevant parties notified.
        </div>
      )}

      <div className="grid grid-cols-2 gap-5">
        {/* Left: Select incident + form */}
        <div className="space-y-4">
          {/* Pending reclassification */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-4 py-3 bg-amber-50 border-b border-amber-200">
              <h2 className="font-semibold text-amber-800 text-sm">Incidents Pending Reclassification</h2>
              <p className="text-xs text-amber-600 mt-0.5">Select an incident below to begin the reclassification process.</p>
            </div>
            <div className="divide-y divide-gray-100">
              {pendingIncidents.map((inc) => (
                <button
                  key={inc.id}
                  onClick={() => handleSelectIncident(inc)}
                  className={`w-full text-left px-4 py-3 hover:bg-blue-50 transition-colors ${selectedIncident?.id === inc.id ? "bg-blue-50 border-l-4 border-blue-600" : "border-l-4 border-transparent"}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xs font-mono text-blue-700 font-medium">{inc.id}</div>
                      <div className="text-sm text-gray-800 mt-0.5">{inc.title}</div>
                      <div className="text-xs text-gray-500 mt-1">{inc.location} · {inc.reportedDate}</div>
                    </div>
                    <span className="bg-amber-100 text-amber-800 border border-amber-300 px-2 py-0.5 rounded text-xs whitespace-nowrap">
                      {inc.currentClassification}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Reclassification form */}
          {selectedIncident && (
            <div className="bg-white rounded-lg border border-blue-200 shadow-sm overflow-hidden">
              <div className="px-4 py-3 bg-[#003366] text-white">
                <h2 className="font-semibold text-sm">Reclassification Form — {selectedIncident.id}</h2>
              </div>
              <form onSubmit={handleSubmit} className="p-4 space-y-4">
                {/* Current info */}
                <div className="grid grid-cols-2 gap-3 p-3 bg-gray-50 rounded border border-gray-200 text-xs">
                  <div><span className="text-gray-500">Current Classification:</span> <span className="font-semibold text-amber-700">{selectedIncident.currentClassification}</span></div>
                  <div><span className="text-gray-500">Current Severity:</span> <span className="font-semibold text-gray-700">{selectedIncident.severity}</span></div>
                  <div><span className="text-gray-500">Location:</span> <span className="text-gray-700">{selectedIncident.location}</span></div>
                  <div><span className="text-gray-500">Reported By:</span> <span className="text-gray-700">{selectedIncident.reportedBy}</span></div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">New Classification *</label>
                    <select
                      value={form.newClassification}
                      onChange={(e) => setForm({ ...form, newClassification: e.target.value })}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                      required
                    >
                      <option value="">-- Select --</option>
                      {classificationOptions.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">New Severity *</label>
                    <select
                      value={form.newSeverity}
                      onChange={(e) => setForm({ ...form, newSeverity: e.target.value })}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                      required
                    >
                      <option value="">-- Select --</option>
                      {severityOptions.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Injury Type</label>
                    <select
                      value={form.injuryType}
                      onChange={(e) => setForm({ ...form, injuryType: e.target.value })}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                      {injuryTypeOptions.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Body Part Affected</label>
                    <select
                      value={form.bodyPart}
                      onChange={(e) => setForm({ ...form, bodyPart: e.target.value })}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                      {bodyPartOptions.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Medical Treatment Days</label>
                    <input
                      type="number"
                      min="0"
                      value={form.daysMedical}
                      onChange={(e) => setForm({ ...form, daysMedical: e.target.value })}
                      placeholder="0"
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Lost Work Days</label>
                    <input
                      type="number"
                      min="0"
                      value={form.daysLost}
                      onChange={(e) => setForm({ ...form, daysLost: e.target.value })}
                      placeholder="0"
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Justification / Remarks *</label>
                  <textarea
                    value={form.justification}
                    onChange={(e) => setForm({ ...form, justification: e.target.value })}
                    rows={3}
                    placeholder="Explain the reason for reclassification based on updated information or medical outcome..."
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Reviewed By</label>
                    <input
                      type="text"
                      value={form.reviewer}
                      onChange={(e) => setForm({ ...form, reviewer: e.target.value })}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Review Date</label>
                    <input
                      type="date"
                      value={form.reviewDate}
                      onChange={(e) => setForm({ ...form, reviewDate: e.target.value })}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="notify"
                    checked={form.notifyReporter}
                    onChange={(e) => setForm({ ...form, notifyReporter: e.target.checked })}
                    className="w-4 h-4 accent-blue-600"
                  />
                  <label htmlFor="notify" className="text-sm text-gray-700">Notify original reporter of reclassification</label>
                </div>

                <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
                  <button type="button" onClick={() => { setSelectedIncident(null); setForm({ ...emptyForm }); }} className="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50">
                    Cancel
                  </button>
                  <button type="submit" className="px-5 py-2 text-sm bg-[#003366] text-white rounded hover:bg-blue-800 font-medium">
                    Submit Reclassification
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Right: History */}
        <div>
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-200">
              <h2 className="font-semibold text-[#003366] text-sm">Reclassification History</h2>
              <p className="text-xs text-gray-400 mt-0.5">Past reclassification records for audit purposes</p>
            </div>
            <div className="divide-y divide-gray-100">
              {history.map((rec) => (
                <div key={rec.id} className="p-4 hover:bg-gray-50">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <span className="text-xs font-mono text-blue-700 font-medium">{rec.id}</span>
                      <span className="mx-1 text-gray-300">·</span>
                      <span className="text-xs font-mono text-gray-500">{rec.incidentId}</span>
                    </div>
                    <span className="text-xs text-gray-400">{rec.reclassDate}</span>
                  </div>
                  <div className="text-sm text-gray-800 mb-2">{rec.title}</div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-amber-100 text-amber-800 border border-amber-300 px-2 py-0.5 rounded text-xs">{rec.from}</span>
                    <span className="text-gray-400">→</span>
                    <span className="bg-blue-100 text-blue-800 border border-blue-300 px-2 py-0.5 rounded text-xs font-semibold">{rec.to}</span>
                  </div>
                  <div className="text-xs text-gray-500 italic">"{rec.justification}"</div>
                  <div className="text-xs text-gray-400 mt-1">By {rec.reclassBy}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
