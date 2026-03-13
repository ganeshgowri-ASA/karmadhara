"use client";

interface BarItem {
  label: string;
  value: number;
  color?: string;
  subLabel?: string;
}

interface HorizontalBarChartProps {
  items: BarItem[];
  valueFormatter?: (v: number) => string;
  title?: string;
  maxItems?: number;
}

export default function HorizontalBarChart({
  items,
  valueFormatter = (v) => v.toLocaleString("en-IN"),
  title,
  maxItems = 10,
}: HorizontalBarChartProps) {
  const displayed = items.slice(0, maxItems);
  const maxVal = Math.max(...displayed.map((i) => i.value), 1);

  return (
    <div className="w-full">
      {title && (
        <div className="text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">{title}</div>
      )}
      <div className="space-y-2">
        {displayed.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <div className="w-36 text-right text-xs text-gray-700 truncate shrink-0" title={item.label}>
              {item.label}
            </div>
            <div className="flex-1 relative h-5 bg-gray-100 rounded overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 rounded transition-all duration-500"
                style={{
                  width: `${(item.value / maxVal) * 100}%`,
                  backgroundColor: item.color || "#C4A265",
                }}
              />
              <span className="absolute inset-0 flex items-center px-2 text-xs font-medium text-gray-800">
                {valueFormatter(item.value)}
              </span>
            </div>
            {item.subLabel && (
              <div className="text-xs text-gray-500 w-20 shrink-0">{item.subLabel}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
