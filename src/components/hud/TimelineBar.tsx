import React from 'react';
import { ERAS } from '../../data/timeline';
import { EXHIBITS } from '../../data/exhibits';
import { EraDefinition, ExhibitMoment } from '../../types';
import { soundEffects } from './SoundEffects';

interface TimelineBarProps {
  nearbyExhibit: ExhibitMoment | null;
  onSelectExhibit: (exhibit: ExhibitMoment) => void;
  onFlyToZ: (z: number) => void;
}

export const TimelineBar: React.FC<TimelineBarProps> = ({
  nearbyExhibit,
  onSelectExhibit,
  onFlyToZ
}) => {
  // Determine current active era based on nearby exhibit
  const activeEraId = nearbyExhibit?.era || 'origin-16';

  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-11/12 max-w-4xl z-30 pointer-events-auto select-none">
      <div className="glass-panel-gold rounded-2xl p-3 border border-yellow-400/30 shadow-2xl backdrop-blur-xl">
        {/* Era Selection Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-2">
          {ERAS.map((era: EraDefinition) => {
            const isActive = activeEraId === era.id;
            return (
              <button
                key={era.id}
                onClick={() => {
                  soundEffects.playMenuClick();
                  onFlyToZ(era.wingZStart - 4);
                }}
                className={`flex flex-col items-start px-3 py-2 rounded-xl transition-all duration-200 border text-left ${
                  isActive 
                    ? 'bg-yellow-500/20 border-yellow-400/70 shadow-glow-gold' 
                    : 'bg-slate-900/60 border-slate-800 hover:bg-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span 
                    className="text-[10px] font-mono font-bold tracking-wider uppercase"
                    style={{ color: era.themeColor }}
                  >
                    {era.years}
                  </span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-ping" />
                  )}
                </div>
                <span className="text-xs font-semibold text-white truncate w-full mt-0.5">
                  {era.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Individual Exhibit Star Quick-Jumps */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1 px-1 border-t border-slate-800/80">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mr-1 hidden sm:inline shrink-0">
            ⭐ STARS:
          </span>
          {EXHIBITS.map((ex) => {
            const isCurrent = nearbyExhibit?.id === ex.id;
            return (
              <button
                key={ex.id}
                onClick={() => {
                  soundEffects.playMenuClick();
                  onFlyToZ(ex.position3D[2]);
                  onSelectExhibit(ex);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all shrink-0 flex items-center gap-1.5 border ${
                  isCurrent 
                    ? 'bg-cs-gold text-slate-950 font-bold border-yellow-300 shadow-glow-gold scale-105' 
                    : 'bg-slate-900/80 text-slate-300 hover:text-white border-slate-700/60 hover:bg-slate-800'
                }`}
                title={`${ex.title} (${ex.year})`}
              >
                <span>#{ex.starIndex}</span>
                <span className="truncate max-w-[90px]">{ex.playerOrTeam.split('/')[0].trim()}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
