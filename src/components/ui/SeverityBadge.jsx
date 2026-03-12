import React from 'react'

const SEVERITY_CONFIG = {
  Critical: {
    dot: 'bg-red-500',
    badge: 'bg-red-100 text-red-700 border border-red-200',
  },
  High: {
    dot: 'bg-orange-500',
    badge: 'bg-orange-100 text-orange-700 border border-orange-200',
  },
  Medium: {
    dot: 'bg-yellow-400',
    badge: 'bg-yellow-100 text-yellow-700 border border-yellow-200',
  },
  Low: {
    dot: 'bg-green-400',
    badge: 'bg-green-100 text-green-700 border border-green-200',
  },
}

export default function SeverityBadge({ severity }) {
  const cfg = SEVERITY_CONFIG[severity] ?? SEVERITY_CONFIG.Low
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${cfg.badge}`}>
      <span className={`w-2 h-2 rounded-full flex-shrink-0 ${cfg.dot}`} />
      {severity}
    </span>
  )
}
