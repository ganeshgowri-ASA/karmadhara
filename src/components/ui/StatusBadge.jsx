import React from 'react'

const STATUS_CONFIG = {
  Open: 'bg-blue-100 text-blue-700 border border-blue-200',
  'In-Progress': 'bg-purple-100 text-purple-700 border border-purple-200',
  Resolved: 'bg-green-100 text-green-700 border border-green-200',
  Closed: 'bg-slate-100 text-slate-600 border border-slate-200',
}

export default function StatusBadge({ status }) {
  const cls = STATUS_CONFIG[status] ?? STATUS_CONFIG.Closed
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${cls}`}>
      {status}
    </span>
  )
}
