import React, { useState, useMemo } from 'react'
import {
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  Clock,
  Activity,
  Filter,
  RefreshCw,
  CalendarDays,
} from 'lucide-react'
import SummaryCard from './SummaryCard'
import IncidentTable from './IncidentTable'

const SEVERITIES = ['All', 'Critical', 'High', 'Medium', 'Low']
const STATUSES   = ['All', 'Open', 'In-Progress', 'Resolved']

function DateRangeFilter({ value, onChange }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <CalendarDays size={15} className="text-slate-400" />
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="border border-slate-200 rounded-lg px-3 py-1.5 text-slate-600 bg-white
                   focus:outline-none focus:ring-2 focus:ring-corporate-300 focus:border-corporate-400 text-sm"
      >
        <option value="7d">Last 7 days</option>
        <option value="30d">Last 30 days</option>
        <option value="90d">Last 90 days</option>
        <option value="all">All time</option>
      </select>
    </div>
  )
}

function FilterPill({ label, options, value, onChange }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-slate-500 font-medium">{label}:</span>
      <div className="flex flex-wrap gap-1">
        {options.map(opt => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors duration-150 ${
              value === opt
                ? 'bg-corporate-700 text-white border-corporate-700'
                : 'bg-white text-slate-600 border-slate-200 hover:border-corporate-400 hover:text-corporate-700'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function IncidentDashboard({ title, subtitle, incidents }) {
  const [dateRange, setDateRange] = useState('30d')
  const [severityFilter, setSeverityFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')

  const summary = useMemo(() => ({
    total:      incidents.length,
    open:       incidents.filter(i => i.status === 'Open').length,
    inProgress: incidents.filter(i => i.status === 'In-Progress').length,
    resolved:   incidents.filter(i => i.status === 'Resolved').length,
    critical:   incidents.filter(i => i.severity === 'Critical').length,
  }), [incidents])

  const filtered = useMemo(() => {
    return incidents.filter(inc => {
      const matchSev    = severityFilter === 'All' || inc.severity === severityFilter
      const matchStatus = statusFilter   === 'All' || inc.status   === statusFilter
      return matchSev && matchStatus
    })
  }, [incidents, severityFilter, statusFilter])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <AlertTriangle size={20} className="text-corporate-700" />
            <h1 className="text-xl font-bold text-slate-800">{title}</h1>
          </div>
          {subtitle && (
            <p className="text-sm text-slate-500 ml-7">{subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-3">
          <DateRangeFilter value={dateRange} onChange={setDateRange} />
          <button
            className="p-1.5 rounded-lg border border-slate-200 text-slate-500
                       hover:bg-corporate-50 hover:text-corporate-700 transition-colors"
            title="Refresh"
          >
            <RefreshCw size={15} />
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <SummaryCard label="Total Incidents" value={summary.total}      icon={Activity}      variant="blue"    />
        <SummaryCard label="Open"            value={summary.open}       icon={AlertCircle}   variant="orange"  />
        <SummaryCard label="In-Progress"     value={summary.inProgress} icon={Clock}         variant="purple"  />
        <SummaryCard label="Resolved"        value={summary.resolved}   icon={CheckCircle2}  variant="green"   />
        <SummaryCard label="Critical"        value={summary.critical}   icon={AlertTriangle} variant="red"     />
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3">
        <div className="flex items-center gap-2 text-slate-700 font-semibold text-sm mb-1">
          <Filter size={14} />
          <span>Filters</span>
        </div>
        <FilterPill
          label="Severity"
          options={SEVERITIES}
          value={severityFilter}
          onChange={setSeverityFilter}
        />
        <FilterPill
          label="Status"
          options={STATUSES}
          value={statusFilter}
          onChange={setStatusFilter}
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-semibold text-slate-700 text-sm">
            Incident Records
            <span className="ml-2 text-xs font-normal text-slate-400">
              ({filtered.length} of {incidents.length})
            </span>
          </h2>
        </div>
        <div className="p-0">
          <IncidentTable incidents={filtered} />
        </div>
      </div>
    </div>
  )
}
