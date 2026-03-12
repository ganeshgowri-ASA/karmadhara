import React from 'react'
import SeverityBadge from './SeverityBadge'
import StatusBadge from './StatusBadge'

export default function IncidentTable({ incidents }) {
  if (incidents.length === 0) {
    return (
      <div className="text-center py-12 text-slate-400 text-sm">
        No incidents match the selected filters.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50">
          <tr>
            {['ID', 'Title', 'Severity', 'Status', 'Assigned To', 'Created Date', 'Updated Date'].map(col => (
              <th
                key={col}
                className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-100">
          {incidents.map((inc, idx) => (
            <tr
              key={inc.id}
              className={`hover:bg-corporate-50 transition-colors duration-100 ${idx % 2 === 1 ? 'bg-slate-50/50' : ''}`}
            >
              <td className="px-4 py-3 font-mono text-xs text-corporate-700 font-semibold whitespace-nowrap">
                {inc.id}
              </td>
              <td className="px-4 py-3 font-medium text-slate-700 max-w-[280px]">
                <span className="line-clamp-2">{inc.title}</span>
              </td>
              <td className="px-4 py-3 whitespace-nowrap">
                <SeverityBadge severity={inc.severity} />
              </td>
              <td className="px-4 py-3 whitespace-nowrap">
                <StatusBadge status={inc.status} />
              </td>
              <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{inc.assignedTo}</td>
              <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{inc.createdDate}</td>
              <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{inc.updatedDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
