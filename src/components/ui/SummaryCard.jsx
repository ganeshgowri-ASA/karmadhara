import React from 'react'

const VARIANT_STYLES = {
  default:  { card: 'bg-white border border-slate-200',          label: 'text-slate-500', value: 'text-slate-800' },
  blue:     { card: 'bg-corporate-700 border border-corporate-600', label: 'text-corporate-200', value: 'text-white' },
  red:      { card: 'bg-red-50 border border-red-200',           label: 'text-red-500',   value: 'text-red-700' },
  orange:   { card: 'bg-orange-50 border border-orange-200',     label: 'text-orange-500',value: 'text-orange-700' },
  purple:   { card: 'bg-purple-50 border border-purple-200',     label: 'text-purple-500',value: 'text-purple-700' },
  green:    { card: 'bg-green-50 border border-green-200',       label: 'text-green-500', value: 'text-green-700' },
}

export default function SummaryCard({ label, value, icon: Icon, variant = 'default' }) {
  const styles = VARIANT_STYLES[variant] ?? VARIANT_STYLES.default
  return (
    <div className={`rounded-xl p-4 flex items-center gap-4 shadow-sm ${styles.card}`}>
      {Icon && (
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0
          ${variant === 'blue' ? 'bg-corporate-600' : 'bg-white shadow-sm border border-slate-100'}`}>
          <Icon size={18} className={styles.value} />
        </div>
      )}
      <div>
        <p className={`text-xs font-medium uppercase tracking-wider ${styles.label}`}>{label}</p>
        <p className={`text-2xl font-bold leading-tight ${styles.value}`}>{value}</p>
      </div>
    </div>
  )
}
