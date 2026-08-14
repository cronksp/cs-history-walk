import React from 'react';
import { MAJOR_ERAS, MAJOR_EXHIBITS } from '../../data/majors';
import { MajorTournamentExhibit, MajorEra } from '../../types';
import { soundEffects } from './SoundEffects';

interface TimelineBarProps {
  nearbyExhibit: MajorTournamentExhibit | null;
  onSelectExhibit: (exhibit: MajorTournamentExhibit) => void;
  onFlyToZ: (z: number) => void;
}

export const TimelineBar: React.FC<TimelineBarProps> = ({
  nearbyExhibit,
  onSelectExhibit,
  onFlyToZ
}) => {
  const activeEraId = nearbyExhibit?.era || 'early-majors';

  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-11/12 max-w-4xl z-30 pointer-events-auto select-none">
      <div className="bg-[#111622]/95 border border-[#2d3748] rounded-xl p-3 shadow-2xl backdrop-blur-md">
        {/* Era Selection Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-2">
          {MAJOR_ERAS.map((era: MajorEra) => {
            const isActive = activeEraId === era.id;
            return (
              <button
                key={era.id}
                onClick={() => {
                  soundEffects.playMenuClick();
                  onFlyToZ(era.wingZStart - 4);
                }}
                className={`flex flex-col items-start px-3 py-2 rounded-lg transition-all duration-150 border text-left cursor-pointer ${
                  isActive 
                    ? 'bg-yellow-500/15 border-yellow-500/60 text-white' 
                    : 'bg-[#161d2b] border-[#222a3a] text-slate-400 hover:text-slate-200 hover:bg-[#1c2538]'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={`text-[10px] font-mono font-bold uppercase ${isActive ? 'text-yellow-400' : 'text-slate-400'}`}>
                    {era.years}
                  </span>
                </div>
                <span className="text-xs font-semibold truncate w-full mt-0.5">
                  {era.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Individual Major Tournament Star Quick-Jumps */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1 px-1 border-t border-[#1e2638]">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mr-1 hidden sm:inline shrink-0 font-semibold">
            MAJORS:
          </span>
          {MAJOR_EXHIBITS.map((ex) => {
            const isCurrent = nearbyExhibit?.id === ex.id;
            return (
              <button
                key={ex.id}
                onClick={() => {
                  soundEffects.playMenuClick();
                  onFlyToZ(ex.position3D[2]);
                  onSelectExhibit(ex);
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-mono transition-all shrink-0 flex items-center gap-1.5 border cursor-pointer ${
                  isCurrent 
                    ? 'bg-yellow-500 text-slate-950 font-bold border-yellow-400' 
                    : 'bg-[#161d2b] text-slate-300 hover:text-white border-[#222a3a] hover:bg-[#1f283d]'
                }`}
                title={`${ex.name} (${ex.year})`}
              >
                <span>M#{ex.majorNumber}</span>
                <span className="truncate max-w-[100px]">{ex.championTeam}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
