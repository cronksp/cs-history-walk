import React from 'react';
import { MAJOR_EXHIBITS, MAJOR_ERAS } from '../../data/majors';
import { MajorTournamentExhibit } from '../../types';

interface RadarMapProps {
  nearbyExhibit: MajorTournamentExhibit | null;
  onSelectExhibit: (exhibit: MajorTournamentExhibit) => void;
  onFlyToZ: (z: number) => void;
}

export const RadarMap: React.FC<RadarMapProps> = ({
  nearbyExhibit,
  onSelectExhibit,
  onFlyToZ
}) => {
  const mapHeight = 180;
  const mapWidth = 60;

  const getMarkerY = (z: number) => {
    const clampedZ = Math.min(10, Math.max(-200, z));
    return ((10 - clampedZ) / 210) * 100;
  };

  return (
    <div className="bg-[#111622]/95 border border-[#2d3748] rounded-xl p-3 shadow-xl flex flex-col items-center select-none backdrop-blur-md">
      <div className="flex items-center justify-between w-full mb-2 px-1">
        <span className="text-[10px] font-mono tracking-wider text-yellow-400 uppercase font-semibold">
          GALLERY MAP
        </span>
        <span className="text-[9px] text-slate-400 font-mono">8 MAJORS</span>
      </div>

      <div 
        className="relative bg-[#0c1018] border border-[#222a3a] rounded-lg overflow-hidden cursor-pointer"
        style={{ width: `${mapWidth}px`, height: `${mapHeight}px` }}
      >
        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2 bg-yellow-500/30" />

        {/* Era Dividers */}
        {MAJOR_ERAS.map((era) => {
          const topPercent = getMarkerY(era.wingZStart);
          return (
            <div
              key={era.id}
              className="absolute left-0 right-0 border-t border-dashed border-slate-700/60"
              style={{ top: `${topPercent}%` }}
              title={era.name}
              onClick={(e) => {
                e.stopPropagation();
                onFlyToZ(era.wingZStart);
              }}
            />
          );
        })}

        {/* Major Tournament Star Dots */}
        {MAJOR_EXHIBITS.map((ex) => {
          const topPercent = getMarkerY(ex.position3D[2]);
          const isNearby = nearbyExhibit?.id === ex.id;

          return (
            <button
              key={ex.id}
              className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                isNearby 
                  ? 'bg-yellow-400 scale-150 ring-2 ring-yellow-300 z-20' 
                  : 'bg-slate-500 hover:bg-yellow-400 hover:scale-125 z-10'
              }`}
              style={{ top: `${topPercent}%` }}
              title={`M#${ex.majorNumber} ${ex.name} (${ex.championTeam})`}
              onClick={(e) => {
                e.stopPropagation();
                onSelectExhibit(ex);
              }}
            />
          );
        })}
      </div>
      <span className="text-[9px] text-slate-500 font-mono mt-1.5">CLICK TO TRAVEL</span>
    </div>
  );
};
