interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  color?: string;
  icon?: string;
}

export default function KPICard({ title, value, subtitle, color = "#003399", icon }: KPICardProps) {
  return (
    <div className="bg-white rounded border border-gray-200 p-3 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="text-xs text-gray-500 font-medium uppercase tracking-wide truncate">{title}</div>
          <div className="text-2xl font-bold mt-1 truncate" style={{ color }}>
            {value}
          </div>
          {subtitle && <div className="text-xs text-gray-400 mt-0.5 truncate">{subtitle}</div>}
        </div>
        {icon && (
          <div className="text-2xl opacity-20 ml-2 shrink-0">{icon}</div>
        )}
      </div>
    </div>
  );
}
