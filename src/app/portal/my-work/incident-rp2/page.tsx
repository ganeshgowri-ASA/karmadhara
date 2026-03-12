export default function IncidentRP2Page() {
  const stats = [
    { label: "Total Incidents", value: "183", change: "+1", color: "bg-blue-500" },
    { label: "Open Incidents", value: "31", change: "-4", color: "bg-yellow-500" },
    { label: "Closed This Month", value: "22", change: "+7", color: "bg-green-500" },
    { label: "Overdue", value: "4", change: "-2", color: "bg-red-500" },
  ];
  const recentIncidents = [
    { id: "INC-RP2-0183", desc: "Pressure relief valve activation - Unit 3", severity: "High", status: "Open", date: "2024-03-11" },
    { id: "INC-RP2-0182", desc: "Minor gas leak detected - Flange B14", severity: "Medium", status: "Under Investigation", date: "2024-03-10" },
    { id: "INC-RP2-0181", desc: "Electrical fault - Substation 4", severity: "High", status: "Closed", date: "2024-03-08" },
    { id: "INC-RP2-0180", desc: "Worker slipped - Wet floor in control room", severity: "Low", status: "Closed", date: "2024-03-06" },
    { id: "INC-RP2-0179", desc: "Crane overload alarm triggered", severity: "Medium", status: "Open", date: "2024-03-05" },
  ];
  return (
    <div className="p-4 space-y-4">
      <div className="bg-white border border-gray-200 rounded shadow-sm">
        <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t flex items-center justify-between">
          <span>Incident Management Dashboard - RP2</span>
          <span className="text-blue-200 font-normal">Last updated: 12 Mar 2024</span>
        </div>
        <div className="p-3 grid grid-cols-4 gap-3">
          {stats.map((s, i) => (
            <div key={i} className="border border-gray-200 rounded p-3">
              <div className={`w-8 h-1 ${s.color} rounded mb-2`} />
              <div className="text-2xl font-bold text-gray-800">{s.value}</div>
              <div className="text-xs text-gray-500">{s.label}</div>
              <div className={`text-xs font-medium mt-1 ${s.change.startsWith("+") ? "text-red-500" : "text-green-500"}`}>{s.change} this week</div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white border border-gray-200 rounded shadow-sm">
        <div className="bg-[#003399] text-white text-xs font-bold px-3 py-2 rounded-t">Recent Incidents - RP2 Plant</div>
        <div className="overflow-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-[#E8EEF8] text-gray-700 border-b border-gray-200">
                <th className="px-3 py-2 text-left font-semibold">Incident ID</th>
                <th className="px-3 py-2 text-left font-semibold">Description</th>
                <th className="px-3 py-2 text-left font-semibold">Severity</th>
                <th className="px-3 py-2 text-left font-semibold">Status</th>
                <th className="px-3 py-2 text-left font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentIncidents.map((inc, i) => (
                <tr key={i} className={`border-b border-gray-100 hover:bg-blue-50 ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}>
                  <td className="px-3 py-2 text-[#003399] font-medium">{inc.id}</td>
                  <td className="px-3 py-2">{inc.desc}</td>
                  <td className="px-3 py-2">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${inc.severity === "Critical" ? "bg-red-100 text-red-700" : inc.severity === "High" ? "bg-orange-100 text-orange-700" : inc.severity === "Medium" ? "bg-yellow-100 text-yellow-700" : "bg-gray-100 text-gray-600"}`}>{inc.severity}</span>
                  </td>
                  <td className="px-3 py-2">
                    <span className={`px-2 py-0.5 rounded text-xs ${inc.status === "Open" ? "bg-blue-100 text-blue-700" : inc.status === "Under Investigation" ? "bg-purple-100 text-purple-700" : "bg-green-100 text-green-700"}`}>{inc.status}</span>
                  </td>
                  <td className="px-3 py-2 text-gray-500">{inc.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
