"use client";
import { useState } from "react";

type LFIRecord = {
  id: string;
  title: string;
  category: string;
  sourceIncident: string;
  site: string;
  publishedDate: string;
  author: string;
  keyLessons: string;
  applicableAreas: string[];
  status: "Draft" | "Under Review" | "Published" | "Archived";
  views: number;
  acknowledged: number;
  total: number;
};

const lfiRecords: LFIRecord[] = [
  {
    id: "LFI-2024-023",
    title: "Preventing Forklift-Pedestrian Collisions in Shared Zones",
    category: "Transport & Vehicles",
    sourceIncident: "INC-2024-049",
    site: "Site A",
    publishedDate: "2024-03-12",
    author: "J. Smith",
    keyLessons: "Dedicated pedestrian corridors, physical barriers, and mandatory mirror installation at blind spots significantly reduce collision risk in shared zones.",
    applicableAreas: ["Warehouse", "Production", "All Sites"],
    status: "Published",
    views: 47,
    acknowledged: 38,
    total: 55,
  },
  {
    id: "LFI-2024-022",
    title: "Hot Work Controls: Lessons from Unauthorized Welding Incident",
    category: "Hot Work",
    sourceIncident: "INC-2024-046",
    site: "Site A",
    publishedDate: "2024-03-08",
    author: "B. Rao",
    keyLessons: "Strict PTW enforcement and area checks before commencing hot work are essential. Gas testing must be completed within 30 minutes of work start.",
    applicableAreas: ["Maintenance", "Production", "Site A", "Site B"],
    status: "Published",
    views: 62,
    acknowledged: 50,
    total: 60,
  },
  {
    id: "LFI-2024-021",
    title: "Chemical Splash Incident: PPE Adequacy & Emergency Response",
    category: "Chemical Safety",
    sourceIncident: "INC-2024-031",
    site: "Site B",
    publishedDate: "2024-03-05",
    author: "A. Chen",
    keyLessons: "Face shields must supplement safety glasses in all chemical handling areas. Emergency eyewash stations must be within 10 seconds travel time.",
    applicableAreas: ["Site B - Coating", "Site C - Utility", "All Chemical Areas"],
    status: "Published",
    views: 78,
    acknowledged: 65,
    total: 70,
  },
  {
    id: "LFI-2024-020",
    title: "Slip & Fall Prevention: Housekeeping and Surface Maintenance",
    category: "Slips, Trips & Falls",
    sourceIncident: "INC-2024-045",
    site: "Site A",
    publishedDate: "2024-03-01",
    author: "R. Patel",
    keyLessons: "Wet floor signage placement and immediate spill containment protocols prevent a significant proportion of slip incidents. Cafeteria transition zones require non-slip mats.",
    applicableAreas: ["Admin", "Cafeteria", "All Sites"],
    status: "Published",
    views: 91,
    acknowledged: 82,
    total: 90,
  },
  {
    id: "LFI-2024-019",
    title: "Electrical Safety: Maintaining Safe Isolation in Switchrooms",
    category: "Electrical Safety",
    sourceIncident: "INC-2024-044",
    site: "Site C",
    publishedDate: "2024-02-25",
    author: "M. Ali",
    keyLessons: "Multi-point LOTO with personal padlocks and proper test-before-touch procedures are non-negotiable. Never assume de-energized without testing.",
    applicableAreas: ["Site C - Electrical", "All Electrical Zones"],
    status: "Published",
    views: 55,
    acknowledged: 44,
    total: 48,
  },
  {
    id: "LFI-2024-018",
    title: "Scaffolding Safety: Pre-Use Inspection Protocols",
    category: "Working at Height",
    sourceIncident: "INC-2024-025",
    site: "Site C",
    publishedDate: "2024-02-18",
    author: "K. Sharma",
    keyLessons: "All scaffolding must be tagged and inspected by a competent person before each use. Incomplete scaffolds must be tagged 'DO NOT USE' immediately.",
    applicableAreas: ["Site A", "Site B", "Site C"],
    status: "Published",
    views: 43,
    acknowledged: 36,
    total: 42,
  },
  {
    id: "LFI-2024-017",
    title: "Manual Handling: Reducing Musculoskeletal Injuries in Assembly",
    category: "Ergonomics & Manual Handling",
    sourceIncident: "N/A",
    site: "Site B",
    publishedDate: "2024-02-10",
    author: "S. Kumar",
    keyLessons: "Mechanical aids must be considered for loads >20kg. Team lifts require a designated coordinator. Task rotation reduces cumulative exposure.",
    applicableAreas: ["Site B - Assembly", "Site A - Warehouse"],
    status: "Published",
    views: 38,
    acknowledged: 28,
    total: 35,
  },
  {
    id: "LFI-2024-016",
    title: "Environmental Spill Response: Stormwater Drain Contamination",
    category: "Environmental",
    sourceIncident: "INC-2024-047",
    site: "Site B",
    publishedDate: "2024-02-05",
    author: "A. Chen",
    keyLessons: "Secondary containment must be verified before any chemical transfer activity. Emergency spill kits must be pre-positioned at all drain locations.",
    applicableAreas: ["Site B", "Site C", "External Areas"],
    status: "Under Review",
    views: 12,
    acknowledged: 0,
    total: 45,
  },
  {
    id: "LFI-2024-015",
    title: "Noise Monitoring: Protecting Hearing in High-Noise Environments",
    category: "Occupational Health",
    sourceIncident: "N/A",
    site: "Site A",
    publishedDate: "2024-01-28",
    author: "B. Rao",
    keyLessons: "Baseline audiometric testing must be conducted within 6 months of employment in high-noise areas. Noise maps must be updated annually.",
    applicableAreas: ["Site A - Fabrication", "Site B - Production"],
    status: "Draft",
    views: 0,
    acknowledged: 0,
    total: 30,
  },
];

const categories = [...new Set(lfiRecords.map((l) => l.category))];

const statusBadge: Record<LFIRecord["status"], string> = {
  Draft: "bg-gray-100 text-gray-700 border-gray-300",
  "Under Review": "bg-amber-100 text-amber-800 border-amber-300",
  Published: "bg-green-100 text-green-800 border-green-300",
  Archived: "bg-slate-100 text-slate-600 border-slate-300",
};

export default function InternalLFIPage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = lfiRecords.filter((l) => {
    const matchSearch = search === "" || l.title.toLowerCase().includes(search.toLowerCase()) || l.id.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter === "All" || l.category === categoryFilter;
    const matchStatus = statusFilter === "All" || l.status === statusFilter;
    return matchSearch && matchCat && matchStatus;
  });

  const published = lfiRecords.filter((l) => l.status === "Published");
  const avgAck = published.length > 0
    ? Math.round(published.reduce((sum, l) => sum + (l.acknowledged / l.total) * 100, 0) / published.length)
    : 0;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#003366]">Internal LFI</h1>
        <p className="text-gray-500 text-sm mt-1">
          Learning From Incidents — Internal lessons library derived from EHS incidents and best practices.
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-5 gap-3 mb-6">
        {[
          { label: "Total LFI Records", value: lfiRecords.length, color: "bg-[#003366] text-white" },
          { label: "Published", value: lfiRecords.filter((l) => l.status === "Published").length, color: "bg-green-600 text-white" },
          { label: "Under Review", value: lfiRecords.filter((l) => l.status === "Under Review").length, color: "bg-amber-500 text-white" },
          { label: "Draft", value: lfiRecords.filter((l) => l.status === "Draft").length, color: "bg-gray-500 text-white" },
          { label: "Avg Acknowledgment", value: `${avgAck}%`, color: "bg-blue-600 text-white" },
        ].map((kpi) => (
          <div key={kpi.label} className={`${kpi.color} rounded-xl p-4 shadow-md`}>
            <div className="text-3xl font-bold">{kpi.value}</div>
            <div className="text-xs font-medium mt-1 opacity-90">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Category breakdown */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 mb-5">
        <h2 className="font-semibold text-[#003366] text-sm mb-3">LFI by Category</h2>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const count = lfiRecords.filter((l) => l.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setCategoryFilter(categoryFilter === cat ? "All" : cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  categoryFilter === cat
                    ? "bg-[#003366] text-white border-[#003366]"
                    : "bg-gray-50 text-gray-600 border-gray-200 hover:border-blue-300 hover:bg-blue-50"
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
          {categoryFilter !== "All" && (
            <button onClick={() => setCategoryFilter("All")} className="px-3 py-1.5 rounded-full text-xs text-red-600 border border-red-200 hover:bg-red-50">
              Clear ×
            </button>
          )}
        </div>
      </div>

      {/* Search & filters */}
      <div className="flex items-center gap-3 mb-4">
        <input
          type="text"
          placeholder="Search LFI title or ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 max-w-sm border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <div className="flex gap-1">
          {["All", "Published", "Under Review", "Draft", "Archived"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded text-xs transition-colors ${statusFilter === s ? "bg-[#003366] text-white" : "bg-white border border-gray-300 text-gray-600 hover:bg-gray-50"}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* LFI table/cards */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-8 text-center text-gray-400 text-sm">
            No LFI records match your search.
          </div>
        ) : (
          filtered.map((lfi) => {
            const ackPct = lfi.total > 0 ? Math.round((lfi.acknowledged / lfi.total) * 100) : 0;
            const isExpanded = expandedId === lfi.id;
            return (
              <div key={lfi.id} className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                <div
                  className="flex items-start gap-4 p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => setExpandedId(isExpanded ? null : lfi.id)}
                >
                  {/* Category pill */}
                  <div className="bg-blue-50 text-blue-700 border border-blue-100 rounded px-2 py-1 text-xs font-medium whitespace-nowrap mt-0.5">
                    {lfi.category}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-xs font-mono text-blue-600 font-medium">{lfi.id}</span>
                        {lfi.sourceIncident !== "N/A" && (
                          <span className="ml-2 text-xs text-gray-400">← {lfi.sourceIncident}</span>
                        )}
                        <h3 className="text-sm font-semibold text-gray-800 mt-0.5">{lfi.title}</h3>
                        <div className="text-xs text-gray-500 mt-1">
                          {lfi.site} · Published {lfi.publishedDate} · By {lfi.author}
                        </div>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <span className={`px-2 py-0.5 rounded border text-xs font-medium ${statusBadge[lfi.status]}`}>
                          {lfi.status}
                        </span>
                      </div>
                    </div>

                    {/* Acknowledgment progress */}
                    {lfi.status === "Published" && (
                      <div className="mt-2 flex items-center gap-2">
                        <div className="text-xs text-gray-500">Acknowledgment:</div>
                        <div className="flex-1 max-w-[120px] bg-gray-100 rounded-full h-2 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${ackPct >= 80 ? "bg-green-500" : ackPct >= 50 ? "bg-amber-400" : "bg-red-400"}`}
                            style={{ width: `${ackPct}%` }}
                          />
                        </div>
                        <div className="text-xs text-gray-600 font-medium">{lfi.acknowledged}/{lfi.total} ({ackPct}%)</div>
                        <div className="text-xs text-gray-400">· {lfi.views} views</div>
                      </div>
                    )}
                  </div>

                  <div className="text-gray-400 text-sm flex-shrink-0">{isExpanded ? "▲" : "▼"}</div>
                </div>

                {/* Expanded: Key lessons + applicable areas */}
                {isExpanded && (
                  <div className="px-4 pb-4 border-t border-gray-100 pt-3 bg-blue-50/30">
                    <div className="mb-3">
                      <div className="text-xs font-semibold text-[#003366] mb-1">Key Lessons Learned</div>
                      <p className="text-sm text-gray-700 leading-relaxed">{lfi.keyLessons}</p>
                    </div>
                    <div className="mb-3">
                      <div className="text-xs font-semibold text-[#003366] mb-1">Applicable Areas</div>
                      <div className="flex flex-wrap gap-2">
                        {lfi.applicableAreas.map((area) => (
                          <span key={area} className="bg-white border border-blue-200 text-blue-700 px-2 py-0.5 rounded text-xs">
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button className="px-4 py-1.5 bg-[#003366] text-white text-xs rounded hover:bg-blue-800 font-medium">
                        View Full LFI
                      </button>
                      {lfi.status === "Published" && (
                        <button className="px-4 py-1.5 bg-green-600 text-white text-xs rounded hover:bg-green-700 font-medium">
                          Acknowledge
                        </button>
                      )}
                      <button className="px-4 py-1.5 border border-gray-300 text-gray-600 text-xs rounded hover:bg-gray-50">
                        Download PDF
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      <div className="mt-3 text-xs text-gray-400 text-right">
        Showing {filtered.length} of {lfiRecords.length} LFI records
      </div>
    </div>
  );
}
