import React from 'react';
import { EXHIBITS } from '../../data/exhibits';
import { ERAS } from '../../data/timeline';
import { ExhibitMoment } from '../../types';

interface RadarMapProps {
  nearbyExhibit: ExhibitMoment | null;
  onSelectExhibit: (exhibit: ExhibitMoment) => void;
  onFlyToZ: (z: number) => void;
}

export const RadarMap: React.FC<RadarMapProps> = ({
  nearbyExhibit,
  onSelectExhibit,
  onFlyToZ
}) => {
  // Gallery spans Z from +10 down to -180 (total ~190 units)
  const mapHeight = 180;
  const mapWidth = 60;

  const getMarkerY = (z: number) => {
    // Map Z (+10 to -180) to (0 to 100%)
    const clampedZ = Math.min(10, Math.max(-180, z));
    return ((10 - clampedZ) / 190) * 100;
  };

  return (
    <div className="glass-panel rounded-xl p-3 border border-slate-700/60 shadow-xl flex flex-col items-center">
      <div className="flex items-center justify-between w-full mb-2 px-1">
        <span className="text-[10px] font-mono tracking-wider text-cs-neon uppercase font-bold flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-cs-neon animate-ping inline-block" />
          GALLERY RADAR
        </span>
        <span className="text-[9px] text-slate-400 font-mono">10 EXHIBITS</span>
      </div>

      {/* Radar Map Graphic */}
      <div 
        className="relative bg-slate-950/80 border border-slate-800 rounded-lg overflow-hidden cursor-crosshair group"
        style={{ width: `${mapWidth}px`, height: `${mapHeight}px` }}
      >
        {/* Radar Grid Lines */}
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#00d2d3_1px,transparent_1px)] [background-size:10px_10px]" />
        
        {/* Center Walkway Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-amber-500/40" />

        {/* Era Dividers */}
        {ERAS.map((era) => {
          const topPercent = getMarkerY(era.wingZStart);
          return (
            <div
              key={era.id}
              className="absolute left-0 right-0 border-t border-dashed opacity-40 hover:opacity-100 transition-opacity"
              style={{ top: `${topPercent}%`, borderColor: era.themeColor }}
              title={`${era.name} (${era.years})`}
              onClick={(e) => {
                e.stopPropagation();
                onFlyToZ(era.wingZStart);
              }}
            />
          );
        })}

        {/* Exhibit Star Dots */}
        {EXHIBITS.map((ex) => {
          const topPercent = getMarkerY(ex.position3D[2]);
          const isNearby = nearbyExhibit?.id === ex.id;

          return (
            <button
              key={ex.id}
              className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full transition-all duration-200 ${
                isNearby 
                  ? 'bg-cs-gold scale-150 ring-4 ring-yellow-400/50 z-20 animate-pulse' 
                  : 'bg-slate-400 hover:bg-cs-neon hover:scale-125 z-10'
              }`}
              style={{ top: `${topPercent}%` }}
              title={`#${ex.starIndex} ${ex.title}`}
              onClick={(e) => {
                e.stopPropagation();
                onSelectExhibit(ex);
              }}
            />
          );
        })}
      </div>
      <span className="text-[9px] text-slate-500 font-mono mt-1.5">CLICK TO NAVIGATE</span>
    </div>
  );
};
