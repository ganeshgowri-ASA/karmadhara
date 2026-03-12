"use client";

interface TileCardProps {
  title: string;
  subtitle?: string;
  tileId: string;
  count?: number;
  icon: React.ReactNode;
  editMode?: boolean;
}

export default function TileCard({ title, subtitle, tileId, count, icon, editMode }: TileCardProps) {
  return (
    <div
      className={`relative bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer select-none group border border-gray-100 hover:border-blue-200 ${editMode ? "ring-2 ring-blue-400 ring-offset-1" : ""}`}
      style={{ minWidth: 0 }}
    >
      {/* Edit mode delete button */}
      {editMode && (
        <button
          className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center z-10 shadow"
          onClick={(e) => e.stopPropagation()}
        >
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
            <path d="M1 1l6 6M7 1L1 7" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      )}

      <div className="p-4 flex flex-col h-full min-h-[100px]">
        {/* Icon area */}
        <div className="flex items-start justify-between mb-3">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center transition-transform group-hover:scale-105"
            style={{ background: "linear-gradient(135deg, #0070F2 0%, #003B8E 100%)" }}
          >
            {icon}
          </div>
          {count !== undefined && (
            <span
              className="text-2xl font-light leading-none"
              style={{ color: "#0070F2" }}
            >
              {count}
            </span>
          )}
        </div>

        {/* Title & info */}
        <div className="flex-1">
          <p className="text-gray-800 text-xs font-semibold leading-snug line-clamp-2">{title}</p>
          {subtitle && (
            <p className="text-gray-400 text-xs mt-1 line-clamp-1">{subtitle}</p>
          )}
        </div>

        {/* Tile ID */}
        <p className="text-gray-300 text-xs mt-2 font-mono">{tileId}</p>
      </div>

      {/* Bottom accent */}
      <div
        className="h-0.5 rounded-b-lg transition-opacity opacity-0 group-hover:opacity-100"
        style={{ background: "linear-gradient(90deg, #0070F2 0%, #003B8E 100%)" }}
      />
    </div>
  );
}
