"use client";
import { useState } from "react";

type RiskItem = {
  id: string;
  hazard: string;
  activity: string;
  location: string;
  initialLikelihood: number;
  initialSeverity: number;
  residualLikelihood: number;
  residualSeverity: number;
  controls: string;
  status: "Open" | "Under Review" | "Controlled" | "Closed";
  reviewer: string;
  reviewDate: string;
};

const riskItems: RiskItem[] = [
  { id: "HITRA-2024-021", hazard: "Chemical Exposure", activity: "Solvent cleaning of equipment", location: "Site B - Production Line 3", initialLikelihood: 4, initialSeverity: 5, residualLikelihood: 2, residualSeverity: 4, controls: "PPE (chemical gloves, goggles), local exhaust ventilation, SOP training", status: "Controlled", reviewer: "A. Chen", reviewDate: "2024-03-10" },
  { id: "HITRA-2024-020", hazard: "Working at Height", activity: "Roof maintenance on storage tank T-201", location: "Site A - Tank Farm", initialLikelihood: 3, initialSeverity: 5, residualLikelihood: 2, residualSeverity: 5, controls: "Fall arrest system, scaffolding inspection, PTW system", status: "Under Review", reviewer: "R. Patel", reviewDate: "2024-03-08" },
  { id: "HITRA-2024-019", hazard: "Mechanical Energy", activity: "Routine maintenance on conveyor belt CB-05", location: "Site A - Warehouse", initialLikelihood: 4, initialSeverity: 4, residualLikelihood: 1, residualSeverity: 4, controls: "LOTO procedure, exclusion zone, trained personnel only", status: "Controlled", reviewer: "J. Smith", reviewDate: "2024-03-05" },
  { id: "HITRA-2024-018", hazard: "Electrical Hazard", activity: "Cable installation in switchroom", location: "Site C - Electrical", initialLikelihood: 3, initialSeverity: 5, residualLikelihood: 2, residualSeverity: 5, controls: "Electrical PTW, insulated tools, live work assessment", status: "Open", reviewer: "M. Ali", reviewDate: "2024-03-12" },
  { id: "HITRA-2024-017", hazard: "Fire & Explosion", activity: "Hot work — welding near flammable storage", location: "Site B - Maintenance", initialLikelihood: 2, initialSeverity: 5, residualLikelihood: 1, residualSeverity: 5, controls: "Hot work permit, fire watch, area clearance, fire suppression standby", status: "Controlled", reviewer: "K. Sharma", reviewDate: "2024-03-01" },
  { id: "HITRA-2024-016", hazard: "Ergonomic Risk", activity: "Manual lifting of heavy components in assembly", location: "Site B - Assembly", initialLikelihood: 5, initialSeverity: 2, residualLikelihood: 3, residualSeverity: 2, controls: "Mechanical aids (hoists), lifting team, training", status: "Controlled", reviewer: "S. Kumar", reviewDate: "2024-02-28" },
  { id: "HITRA-2024-015", hazard: "Noise Exposure", activity: "Operation of heavy grinding equipment", location: "Site A - Fabrication", initialLikelihood: 5, initialSeverity: 3, residualLikelihood: 3, residualSeverity: 3, controls: "Hearing protection mandatory, noise monitoring, rotation schedule", status: "Under Review", reviewer: "B. Rao", reviewDate: "2024-02-25" },
  { id: "HITRA-2024-014", hazard: "Vehicle / Pedestrian", activity: "Forklift operations in shared pedestrian zone", location: "Site A - Warehouse", initialLikelihood: 4, initialSeverity: 5, residualLikelihood: 2, residualSeverity: 5, controls: "Segregated lanes, speed limits, spotters, mirrors, pedestrian barriers", status: "Open", reviewer: "J. Smith", reviewDate: "2024-03-11" },
];

function getRiskScore(l: number, s: number) {
  return l * s;
}

function getRiskLevel(score: number): { label: string; color: string; bg: string } {
  if (score >= 15) return { label: "Extreme", color: "text-red-800", bg: "bg-red-600" };
  if (score >= 10) return { label: "High", color: "text-red-700", bg: "bg-red-400" };
  if (score >= 5) return { label: "Medium", color: "text-amber-700", bg: "bg-amber-400" };
  return { label: "Low", color: "text-green-700", bg: "bg-green-400" };
}

function getCellColor(l: number, s: number): string {
  const score = l * s;
  if (score >= 15) return "bg-red-600 text-white";
  if (score >= 10) return "bg-red-300 text-red-900";
  if (score >= 5) return "bg-amber-300 text-amber-900";
  return "bg-green-200 text-green-900";
}

const statusBadge: Record<RiskItem["status"], string> = {
  Open: "bg-red-100 text-red-800 border-red-300",
  "Under Review": "bg-amber-100 text-amber-800 border-amber-300",
  Controlled: "bg-blue-100 text-blue-800 border-blue-300",
  Closed: "bg-green-100 text-green-800 border-green-300",
};

export default function HITRADashboardPage() {
  const [activeTab, setActiveTab] = useState<"register" | "matrix">("matrix");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = riskItems.filter((r) => statusFilter === "All" || r.status === statusFilter);

  // Risk matrix 5x5 grid
  const likelihood = [5, 4, 3, 2, 1];
  const severity = [1, 2, 3, 4, 5];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#003366]">HITRA Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">
          Hazard Identification &amp; Risk Assessment — Risk register and risk matrix view.
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-5 gap-3 mb-6">
        {[
          { label: "Total Hazards", value: riskItems.length, color: "bg-[#003366] text-white" },
          { label: "Open", value: riskItems.filter((r) => r.status === "Open").length, color: "bg-red-600 text-white" },
          { label: "Under Review", value: riskItems.filter((r) => r.status === "Under Review").length, color: "bg-amber-500 text-white" },
          { label: "Controlled", value: riskItems.filter((r) => r.status === "Controlled").length, color: "bg-blue-600 text-white" },
          { label: "Extreme Risk", value: riskItems.filter((r) => getRiskScore(r.initialLikelihood, r.initialSeverity) >= 15).length, color: "bg-red-800 text-white" },
        ].map((kpi) => (
          <div key={kpi.label} className={`${kpi.color} rounded-xl p-4 shadow-md`}>
            <div className="text-3xl font-bold">{kpi.value}</div>
            <div className="text-xs font-medium mt-1 opacity-90">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-4">
        <button
          onClick={() => setActiveTab("matrix")}
          className={`px-5 py-2 rounded-t text-sm font-medium transition-colors ${activeTab === "matrix" ? "bg-white border border-b-0 border-gray-200 text-[#003366]" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
        >
          Risk Matrix
        </button>
        <button
          onClick={() => setActiveTab("register")}
          className={`px-5 py-2 rounded-t text-sm font-medium transition-colors ${activeTab === "register" ? "bg-white border border-b-0 border-gray-200 text-[#003366]" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
        >
          Risk Register
        </button>
      </div>

      {activeTab === "matrix" && (
        <div className="grid grid-cols-2 gap-6">
          {/* Risk matrix */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
            <h2 className="font-semibold text-[#003366] mb-4">5×5 Risk Matrix</h2>
            <div className="flex">
              {/* Y-axis label */}
              <div className="flex items-center mr-2">
                <div className="text-xs text-gray-500 font-medium" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
                  LIKELIHOOD →
                </div>
              </div>
              <div className="flex-1">
                {/* Column headers (severity) */}
                <div className="flex mb-1">
                  <div className="w-16" />
                  {severity.map((s) => (
                    <div key={s} className="flex-1 text-center text-xs font-medium text-gray-500">
                      {s}
                    </div>
                  ))}
                </div>
                {likelihood.map((l) => (
                  <div key={l} className="flex mb-1">
                    <div className="w-16 text-xs text-gray-500 font-medium flex items-center">{l}</div>
                    {severity.map((s) => {
                      const score = l * s;
                      const cellColor = getCellColor(l, s);
                      const itemsInCell = riskItems.filter(
                        (r) => r.initialLikelihood === l && r.initialSeverity === s
                      );
                      return (
                        <div
                          key={s}
                          className={`flex-1 h-14 ${cellColor} border border-white/50 flex flex-col items-center justify-center text-xs font-bold rounded cursor-default relative group`}
                        >
                          <span>{score}</span>
                          {itemsInCell.length > 0 && (
                            <span className="bg-black/30 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center mt-0.5">
                              {itemsInCell.length}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
                <div className="text-center text-xs text-gray-500 font-medium mt-1">SEVERITY →</div>
              </div>
            </div>

            {/* Legend */}
            <div className="mt-4 flex gap-3 flex-wrap">
              {[
                { label: "Low (1–4)", color: "bg-green-200" },
                { label: "Medium (5–9)", color: "bg-amber-300" },
                { label: "High (10–14)", color: "bg-red-300" },
                { label: "Extreme (15–25)", color: "bg-red-600" },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-1.5 text-xs text-gray-600">
                  <div className={`w-4 h-4 rounded ${l.color}`} />
                  {l.label}
                </div>
              ))}
            </div>
          </div>

          {/* Risk summary + top hazards */}
          <div className="space-y-4">
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
              <h2 className="font-semibold text-[#003366] mb-3">Risk Distribution</h2>
              <div className="space-y-2">
                {[
                  { label: "Extreme (≥15)", items: riskItems.filter(r => getRiskScore(r.initialLikelihood, r.initialSeverity) >= 15), color: "bg-red-600" },
                  { label: "High (10–14)", items: riskItems.filter(r => { const s = getRiskScore(r.initialLikelihood, r.initialSeverity); return s >= 10 && s < 15; }), color: "bg-red-400" },
                  { label: "Medium (5–9)", items: riskItems.filter(r => { const s = getRiskScore(r.initialLikelihood, r.initialSeverity); return s >= 5 && s < 10; }), color: "bg-amber-400" },
                  { label: "Low (1–4)", items: riskItems.filter(r => getRiskScore(r.initialLikelihood, r.initialSeverity) < 5), color: "bg-green-400" },
                ].map((level) => (
                  <div key={level.label} className="flex items-center gap-3">
                    <div className="w-28 text-xs text-gray-600">{level.label}</div>
                    <div className="flex-1 bg-gray-100 rounded-full h-5 overflow-hidden">
                      <div
                        className={`${level.color} h-full rounded-full flex items-center px-2 text-white text-xs font-medium transition-all`}
                        style={{ width: level.items.length > 0 ? `${(level.items.length / riskItems.length) * 100}%` : "0%", minWidth: level.items.length > 0 ? "24px" : "0" }}
                      >
                        {level.items.length > 0 ? level.items.length : ""}
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 w-4">{level.items.length}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
              <h2 className="font-semibold text-[#003366] mb-3">Top Extreme / High Risks</h2>
              <div className="space-y-2">
                {riskItems
                  .filter((r) => getRiskScore(r.initialLikelihood, r.initialSeverity) >= 10)
                  .sort((a, b) => getRiskScore(b.initialLikelihood, b.initialSeverity) - getRiskScore(a.initialLikelihood, a.initialSeverity))
                  .map((r) => {
                    const score = getRiskScore(r.initialLikelihood, r.initialSeverity);
                    const level = getRiskLevel(score);
                    return (
                      <div key={r.id} className="flex items-start gap-2 p-2 rounded border border-gray-100 hover:bg-gray-50">
                        <div className={`${level.bg} text-white text-xs font-bold rounded px-1.5 py-0.5 min-w-[28px] text-center`}>{score}</div>
                        <div>
                          <div className="text-xs font-medium text-gray-800">{r.hazard}</div>
                          <div className="text-xs text-gray-500">{r.location}</div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "register" && (
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h2 className="font-semibold text-[#003366]">Hazard & Risk Register</h2>
            <div className="flex gap-1">
              {["All", "Open", "Under Review", "Controlled", "Closed"].map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1 rounded text-xs transition-colors ${statusFilter === s ? "bg-[#003366] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-50 text-left text-xs text-gray-500 border-b border-gray-200">
                <th className="px-3 py-3 font-medium">ID</th>
                <th className="px-3 py-3 font-medium">Hazard</th>
                <th className="px-3 py-3 font-medium">Activity</th>
                <th className="px-3 py-3 font-medium">Location</th>
                <th className="px-3 py-3 font-medium">Initial Risk</th>
                <th className="px-3 py-3 font-medium">Residual Risk</th>
                <th className="px-3 py-3 font-medium">Controls</th>
                <th className="px-3 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, idx) => {
                const initScore = getRiskScore(r.initialLikelihood, r.initialSeverity);
                const residScore = getRiskScore(r.residualLikelihood, r.residualSeverity);
                const initLevel = getRiskLevel(initScore);
                const residLevel = getRiskLevel(residScore);
                return (
                  <tr key={r.id} className={`border-t border-gray-100 hover:bg-blue-50 transition-colors ${idx % 2 === 0 ? "" : "bg-gray-50/50"}`}>
                    <td className="px-3 py-3 font-mono text-blue-700 font-medium">{r.id}</td>
                    <td className="px-3 py-3 text-gray-700 font-medium">{r.hazard}</td>
                    <td className="px-3 py-3 text-gray-600 max-w-[120px]">{r.activity}</td>
                    <td className="px-3 py-3 text-gray-500">{r.location}</td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1">
                        <span className={`${initLevel.bg} text-white font-bold text-xs rounded px-1 py-0.5`}>{initScore}</span>
                        <span className={`text-xs ${initLevel.color}`}>{initLevel.label}</span>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1">
                        <span className={`${residLevel.bg} text-white font-bold text-xs rounded px-1 py-0.5`}>{residScore}</span>
                        <span className={`text-xs ${residLevel.color}`}>{residLevel.label}</span>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-gray-500 max-w-[150px] truncate" title={r.controls}>{r.controls}</td>
                    <td className="px-3 py-3">
                      <span className={`px-2 py-0.5 rounded border text-xs font-medium ${statusBadge[r.status]}`}>
                        {r.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div className="px-4 py-3 bg-gray-50 border-t text-xs text-gray-500">
            {filtered.length} hazard records shown
          </div>
        </div>
      )}
    </div>
  );
}
