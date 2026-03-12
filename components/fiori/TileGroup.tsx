"use client";

import TileCard from "./TileCard";

interface Tile {
  title: string;
  subtitle?: string;
  tileId: string;
  count?: number;
  icon: React.ReactNode;
}

interface TileGroupProps {
  groupTitle: string;
  tiles: Tile[];
  editMode: boolean;
}

export default function TileGroup({ groupTitle, tiles, editMode }: TileGroupProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-3">
        <h2 className="text-white text-sm font-semibold tracking-wide">{groupTitle}</h2>
        <div className="flex-1 h-px bg-white/20" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
        {tiles.map((tile) => (
          <TileCard
            key={tile.tileId + tile.title}
            title={tile.title}
            subtitle={tile.subtitle}
            tileId={tile.tileId}
            count={tile.count}
            icon={tile.icon}
            editMode={editMode}
          />
        ))}
        {editMode && (
          <button className="bg-white/10 border-2 border-dashed border-white/30 rounded-lg min-h-[100px] flex flex-col items-center justify-center gap-2 hover:bg-white/15 transition-colors">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 4v12M4 10h12" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="text-white/60 text-xs">Add Tile</span>
          </button>
        )}
      </div>
    </div>
  );
}
