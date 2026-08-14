import React from 'react';
import { Volume2, VolumeX, Eye, Trophy } from 'lucide-react';
import { MajorTournamentExhibit } from '../../types';
import { soundEffects } from './SoundEffects';

interface NavigationOverlayProps {
  nearbyExhibit: MajorTournamentExhibit | null;
  cameraMode: 'fps' | 'tps';
  isMuted: boolean;
  onToggleCameraMode: () => void;
  onToggleMute: () => void;
  onOpenExhibit: (exhibit: MajorTournamentExhibit) => void;
}

export const NavigationOverlay: React.FC<NavigationOverlayProps> = ({
  nearbyExhibit,
  cameraMode,
  isMuted,
  onToggleCameraMode,
  onToggleMute,
  onOpenExhibit
}) => {
  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-6 z-30 select-none">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between w-full">
        {/* Clean Logo */}
        <div className="pointer-events-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#1a2334] border border-yellow-500/40 flex items-center justify-center">
            <Trophy className="w-5 h-5 text-yellow-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              CS:MAJOR ARCHIVES
              <span className="text-[10px] px-2 py-0.5 rounded bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 font-mono font-semibold">
                WALK OF FAME
              </span>
            </h1>
            <p className="text-xs text-slate-400 font-mono">
              Valve Counter-Strike Major Championships & Official Match Stats
            </p>
          </div>
        </div>

        {/* Top Right Controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          {/* Camera View Switch */}
          <button
            onClick={() => {
              soundEffects.playMenuClick();
              onToggleCameraMode();
            }}
            className="bg-[#141b27]/90 hover:bg-[#1f293b] text-xs font-mono px-3.5 py-2 rounded-lg border border-[#2d3748] flex items-center gap-2 text-slate-200 hover:text-white transition-all cursor-pointer"
            title="Toggle First-Person and Third-Person view"
          >
            <Eye className="w-4 h-4 text-slate-400" />
            <span className="hidden sm:inline">VIEW:</span>
            <span className="font-bold text-yellow-400 uppercase">{cameraMode === 'fps' ? '1st Person' : '3rd Person'}</span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={() => {
              onToggleMute();
              soundEffects.playMenuClick();
            }}
            className={`p-2.5 rounded-lg border transition-all cursor-pointer ${
              isMuted 
                ? 'border-red-500/30 text-red-400 bg-red-950/20' 
                : 'border-[#2d3748] bg-[#141b27]/90 text-slate-200 hover:text-white hover:bg-[#1f293b]'
            }`}
            title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-yellow-400" />}
          </button>
        </div>
      </div>

      {/* Center Screen: Subtle Dot Crosshair & Interaction Prompt */}
      <div className="flex flex-col items-center justify-center pointer-events-none">
        {/* Minimalist Center Reticle */}
        {cameraMode === 'fps' && (
          <div className="w-1.5 h-1.5 rounded-full bg-white/70 shadow-[0_0_4px_rgba(255,255,255,0.8)]" />
        )}

        {/* Proximity Interaction Banner */}
        {nearbyExhibit && (
          <div className="pointer-events-auto mt-8 flex flex-col items-center">
            <button
              onClick={() => {
                soundEffects.playInspectSwoosh();
                onOpenExhibit(nearbyExhibit);
              }}
              className="bg-[#131a26]/95 hover:bg-[#1c2537] border border-yellow-500/60 px-6 py-3 rounded-full flex items-center gap-3 cursor-pointer shadow-xl transition-transform hover:scale-105"
            >
              <div className="w-6 h-6 rounded-full bg-yellow-500 text-slate-950 font-bold flex items-center justify-center text-xs font-mono">
                E
              </div>
              <div className="text-left">
                <div className="text-[10px] font-mono text-yellow-400 uppercase tracking-wider font-semibold">
                  MAJOR #{nearbyExhibit.majorNumber} • {nearbyExhibit.year}
                </div>
                <div className="text-sm font-bold text-white">
                  {nearbyExhibit.name} — {nearbyExhibit.championTeam}
                </div>
              </div>
            </button>
            <span className="text-[10px] text-slate-400 font-mono mt-1.5 bg-[#0b0e14]/90 px-3 py-0.5 rounded-full border border-slate-800">
              Press [E] or Click to View Match Details & Rosters
            </span>
          </div>
        )}
      </div>

      {/* Bottom Controls Helper Overlay */}
      <div className="flex items-end justify-between">
        <div className="bg-[#111622]/90 px-3.5 py-2 rounded-lg text-[11px] font-mono text-slate-300 border border-[#2d3748] flex items-center gap-4 hidden sm:flex">
          <span className="flex items-center gap-1.5">
            <kbd className="px-1.5 py-0.5 bg-[#1e2738] border border-slate-700 rounded text-yellow-400 font-semibold">W</kbd>
            <kbd className="px-1.5 py-0.5 bg-[#1e2738] border border-slate-700 rounded text-yellow-400 font-semibold">A</kbd>
            <kbd className="px-1.5 py-0.5 bg-[#1e2738] border border-slate-700 rounded text-yellow-400 font-semibold">S</kbd>
            <kbd className="px-1.5 py-0.5 bg-[#1e2738] border border-slate-700 rounded text-yellow-400 font-semibold">D</kbd>
            Move
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-[#1e2738] border border-slate-700 rounded text-yellow-400 font-semibold">SHIFT</kbd>
            Sprint
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-[#1e2738] border border-slate-700 rounded text-yellow-400 font-semibold">MOUSE</kbd>
            Look
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-[#1e2738] border border-slate-700 rounded text-slate-200 font-semibold">CLICK CANVAS</kbd>
            Lock Mouse
          </span>
        </div>
      </div>
    </div>
  );
};
