import React from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, ClipboardList, Settings, ArrowRight } from 'lucide-react'

const QUICK_LINKS = [
  {
    label: 'EWPL Incidents',
    description: 'East West Pipeline Limited incident dashboard',
    to: '/portal/work/incident-ewpl',
    icon: AlertTriangle,
    color: 'text-red-600 bg-red-50 border-red-100',
  },
  {
    label: 'RP2 Incidents',
    description: 'Regasification Plant 2 incident dashboard',
    to: '/portal/work/incident-rp2',
    icon: AlertTriangle,
    color: 'text-orange-600 bg-orange-50 border-orange-100',
  },
  {
    label: 'Work Orders',
    description: 'Manage operational work orders',
    to: '/portal/work/orders',
    icon: ClipboardList,
    color: 'text-blue-600 bg-blue-50 border-blue-100',
  },
]

export default function PortalHome() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-slate-800 mb-1">Welcome to KarmaDhara</h1>
      <p className="text-slate-500 text-sm mb-8">Enterprise Portal &amp; Workflow Authorization Platform</p>

      <div className="grid sm:grid-cols-2 gap-4">
        {QUICK_LINKS.map(link => (
          <Link
            key={link.to}
            to={link.to}
            className="group flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-200
                       hover:border-corporate-400 hover:shadow-md transition-all duration-150"
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 border ${link.color}`}>
              <link.icon size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-slate-700 text-sm">{link.label}</p>
              <p className="text-xs text-slate-400 truncate">{link.description}</p>
            </div>
            <ArrowRight size={16} className="text-slate-300 group-hover:text-corporate-600 flex-shrink-0 transition-colors" />
          </Link>
        ))}
      </div>
    </div>
  )
}
