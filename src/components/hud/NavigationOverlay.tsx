import React from 'react';
import { Volume2, VolumeX, Eye, Sparkles, Trophy } from 'lucide-react';
import { ExhibitMoment } from '../../types';
import { soundEffects } from './SoundEffects';

interface NavigationOverlayProps {
  nearbyExhibit: ExhibitMoment | null;
  cameraMode: 'fps' | 'tps';
  isMuted: boolean;
  onToggleCameraMode: () => void;
  onToggleMute: () => void;
  onOpenExhibit: (exhibit: ExhibitMoment) => void;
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
        {/* Logo & Subtitle */}
        <div className="pointer-events-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cs-gold to-amber-600 flex items-center justify-center shadow-glow-gold border border-yellow-300/40">
            <Trophy className="w-5 h-5 text-slate-950 stroke-[2.5]" />
          </div>
          <div>
            <h1 className="font-display text-xl md:text-2xl font-black tracking-wider text-white flex items-center gap-2">
              CS:<span className="gold-gradient-text">LEGENDS</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-cs-gold/20 border border-cs-gold/40 text-cs-gold font-mono font-normal">
                WALK OF FAME
              </span>
            </h1>
            <p className="text-xs text-slate-400 font-mono tracking-tight">
              Interactive 3D Counter-Strike History & Hall of Fame
            </p>
          </div>
        </div>

        {/* Top Right Quick Controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          {/* Camera Mode Toggle Button */}
          <button
            onClick={() => {
              soundEffects.playMenuClick();
              onToggleCameraMode();
            }}
            className="glass-panel hover:bg-slate-800/80 transition-all text-xs font-mono px-3.5 py-2 rounded-lg border border-slate-700/60 flex items-center gap-2 text-slate-200 hover:text-white active:scale-95"
            title="Toggle between First-Person and Third-Person Drone view"
          >
            <Eye className="w-4 h-4 text-cs-neon" />
            <span className="hidden sm:inline">VIEW:</span>
            <span className="font-bold text-cs-neon uppercase">{cameraMode === 'fps' ? '1st Person' : '3rd Person'}</span>
          </button>

          {/* Sound Mute Toggle */}
          <button
            onClick={() => {
              onToggleMute();
              soundEffects.playMenuClick();
            }}
            className={`glass-panel p-2.5 rounded-lg border transition-all active:scale-95 ${
              isMuted 
                ? 'border-red-500/40 text-red-400 bg-red-950/20' 
                : 'border-slate-700/60 text-slate-200 hover:text-white'
            }`}
            title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-cs-gold" />}
          </button>
        </div>
      </div>

      {/* Center Screen: Interactive Crosshair & Action Prompt */}
      <div className="flex flex-col items-center justify-center pointer-events-none">
        {/* Subtle CS Green/White Crosshair in FPS Mode */}
        {cameraMode === 'fps' && (
          <div className="relative w-7 h-7 flex items-center justify-center opacity-75 animate-crosshair">
            <div className="absolute w-[2px] h-3 bg-emerald-400 top-0 left-1/2 -translate-x-1/2 shadow-[0_0_4px_#34d399]" />
            <div className="absolute w-[2px] h-3 bg-emerald-400 bottom-0 left-1/2 -translate-x-1/2 shadow-[0_0_4px_#34d399]" />
            <div className="absolute h-[2px] w-3 bg-emerald-400 left-0 top-1/2 -translate-y-1/2 shadow-[0_0_4px_#34d399]" />
            <div className="absolute h-[2px] w-3 bg-emerald-400 right-0 top-1/2 -translate-y-1/2 shadow-[0_0_4px_#34d399]" />
            <div className="w-1 h-1 rounded-full bg-emerald-300" />
          </div>
        )}

        {/* Proximity Interaction Banner */}
        {nearbyExhibit && (
          <div className="pointer-events-auto mt-8 flex flex-col items-center animate-bounce">
            <button
              onClick={() => {
                soundEffects.playInspectSwoosh();
                onOpenExhibit(nearbyExhibit);
              }}
              className="glass-panel-gold hover:scale-105 transition-transform duration-200 px-6 py-3 rounded-full flex items-center gap-3 cursor-pointer shadow-glow-gold group"
            >
              <div className="w-6 h-6 rounded-full bg-cs-gold text-slate-950 font-black flex items-center justify-center text-xs font-display">
                E
              </div>
              <div className="text-left">
                <div className="text-[11px] font-mono text-cs-gold tracking-widest uppercase flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  LEGENDARY EXHIBIT #{nearbyExhibit.starIndex}
                </div>
                <div className="text-sm font-bold text-white group-hover:text-yellow-200 transition-colors">
                  {nearbyExhibit.title}
                </div>
              </div>
            </button>
            <span className="text-[10px] text-slate-400 font-mono mt-1.5 bg-black/60 px-2.5 py-0.5 rounded-full border border-slate-800">
              Press [E] or Click to Open Deep Dive Theater
            </span>
          </div>
        )}
      </div>

      {/* Bottom Controls Helper Overlay */}
      <div className="flex items-end justify-between">
        <div className="glass-panel px-3.5 py-2 rounded-lg text-[11px] font-mono text-slate-300 border border-slate-700/50 flex items-center gap-4 hidden sm:flex">
          <span className="flex items-center gap-1.5">
            <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-600 rounded text-yellow-400 font-bold">W</kbd>
            <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-600 rounded text-yellow-400 font-bold">A</kbd>
            <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-600 rounded text-yellow-400 font-bold">S</kbd>
            <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-600 rounded text-yellow-400 font-bold">D</kbd>
            Walk
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-600 rounded text-yellow-400 font-bold">SHIFT</kbd>
            Sprint
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-600 rounded text-yellow-400 font-bold">MOUSE</kbd>
            Look
          </span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-slate-800 border border-slate-600 rounded text-cyan-400 font-bold">CLICK CANVAS</kbd>
            Lock Mouse
          </span>
        </div>
      </div>
    </div>
  );
};
