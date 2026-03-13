"use client";

interface GaugeChartProps {
  value: number;
  max: number;
  label: string;
  color?: string;
  size?: number;
}

export default function GaugeChart({
  value,
  max,
  label,
  color = "#C4A265",
  size = 160,
}: GaugeChartProps) {
  const percentage = max > 0 ? Math.min(value / max, 1) : 0;
  // Semicircle: angle goes from 180° (left) to 0° (right)
  // needle angle: 180 - percentage * 180 degrees
  const needleAngle = 180 - percentage * 180;
  const r = size * 0.38;
  const cx = size / 2;
  const cy = size * 0.55;

  // Arc path for the gauge background (180° semicircle)
  const arcPath = (innerR: number, outerR: number, startAngle: number, endAngle: number) => {
    const toRad = (deg: number) => (deg * Math.PI) / 180;
    const x1 = cx + outerR * Math.cos(toRad(startAngle));
    const y1 = cy - outerR * Math.sin(toRad(startAngle));
    const x2 = cx + outerR * Math.cos(toRad(endAngle));
    const y2 = cy - outerR * Math.sin(toRad(endAngle));
    const x3 = cx + innerR * Math.cos(toRad(endAngle));
    const y3 = cy - innerR * Math.sin(toRad(endAngle));
    const x4 = cx + innerR * Math.cos(toRad(startAngle));
    const y4 = cy - innerR * Math.sin(toRad(startAngle));
    const largeArc = Math.abs(endAngle - startAngle) > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${outerR} ${outerR} 0 ${largeArc} 0 ${x2} ${y2} L ${x3} ${y3} A ${innerR} ${innerR} 0 ${largeArc} 1 ${x4} ${y4} Z`;
  };

  // Needle
  const needleRad = (needleAngle * Math.PI) / 180;
  const needleLen = r * 0.85;
  const nx = cx + needleLen * Math.cos(needleRad);
  const ny = cy - needleLen * Math.sin(needleRad);

  // Zone colors: green (0-60°), yellow (60-120°), red (120-180°)
  // In our reversed scale: green = high%, yellow = mid%, red = low%
  // Zones: 0-33% = red zone (180-120°), 34-66% = yellow (120-60°), 67-100% = green (60-0°)
  const greenPath = arcPath(r * 0.55, r, 0, 60);
  const yellowPath = arcPath(r * 0.55, r, 60, 120);
  const redPath = arcPath(r * 0.55, r, 120, 180);

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size * 0.65} viewBox={`0 0 ${size} ${size * 0.65}`}>
        {/* Background arcs */}
        <path d={greenPath} fill="#dcfce7" stroke="#e5e7eb" strokeWidth="0.5" />
        <path d={yellowPath} fill="#fef9c3" stroke="#e5e7eb" strokeWidth="0.5" />
        <path d={redPath} fill="#fee2e2" stroke="#e5e7eb" strokeWidth="0.5" />

        {/* Value arc (filled) */}
        {percentage > 0 && (
          <path
            d={arcPath(r * 0.55, r, 180 - percentage * 180, 180)}
            fill={color}
            opacity="0.7"
          />
        )}

        {/* Tick marks */}
        {[0, 30, 60, 90, 120, 150, 180].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const x1t = cx + (r + 3) * Math.cos(rad);
          const y1t = cy - (r + 3) * Math.sin(rad);
          const x2t = cx + r * Math.cos(rad);
          const y2t = cy - r * Math.sin(rad);
          return <line key={angle} x1={x1t} y1={y1t} x2={x2t} y2={y2t} stroke="#9ca3af" strokeWidth="1" />;
        })}

        {/* Needle */}
        <line
          x1={cx}
          y1={cy}
          x2={nx}
          y2={ny}
          stroke="#374151"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx={cx} cy={cy} r="5" fill="#374151" />
        <circle cx={cx} cy={cy} r="3" fill="#f9fafb" />

        {/* Value text */}
        <text
          x={cx}
          y={cy * 1.18}
          textAnchor="middle"
          fontSize="14"
          fontWeight="bold"
          fill={color}
        >
          {value}
        </text>
      </svg>
      <div className="text-xs text-gray-600 text-center mt-1 font-medium">{label}</div>
      <div className="text-xs text-gray-400 text-center">of {max} total</div>
    </div>
  );
}
