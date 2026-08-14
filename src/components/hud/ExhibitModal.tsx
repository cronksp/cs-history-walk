import React, { useEffect } from 'react';
import { X, Play, Trophy, Users, Award, ChevronLeft, ChevronRight, Sparkles, MapPin, Calendar, Quote } from 'lucide-react';
import { ExhibitMoment } from '../../types';
import { EXHIBITS } from '../../data/exhibits';
import { soundEffects } from './SoundEffects';

interface ExhibitModalProps {
  exhibit: ExhibitMoment | null;
  onClose: () => void;
  onSelectExhibit: (exhibit: ExhibitMoment) => void;
}

export const ExhibitModal: React.FC<ExhibitModalProps> = ({
  exhibit,
  onClose,
  onSelectExhibit
}) => {
  // Setup ESC key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundEffects.playMenuClick();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!exhibit) return null;

  // Find index in EXHIBITS for Prev / Next navigation
  const currentIndex = EXHIBITS.findIndex((e) => e.id === exhibit.id);
  const prevExhibit = currentIndex > 0 ? EXHIBITS[currentIndex - 1] : null;
  const nextExhibit = currentIndex < EXHIBITS.length - 1 ? EXHIBITS[currentIndex + 1] : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      {/* Modal Main Container */}
      <div className="relative w-full max-w-5xl max-h-[90vh] bg-[#0c101a] border border-yellow-400/40 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/80">
          <div className="flex items-center gap-3">
            <div 
              className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-slate-950 text-xs font-display shadow-glow-gold"
              style={{ backgroundColor: exhibit.colorAccent }}
            >
              #{exhibit.starIndex}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded bg-slate-800 text-yellow-400 border border-yellow-400/30">
                  {exhibit.tournament}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                  <Calendar className="w-3.5 h-3.5" />
                  {exhibit.date}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-red-400" />
                  {exhibit.map}
                </span>
              </div>
              <h2 className="text-xl md:text-2xl font-black text-white font-display mt-0.5">
                {exhibit.title}
              </h2>
            </div>
          </div>

          {/* Close & Navigation Buttons */}
          <div className="flex items-center gap-2">
            {prevExhibit && (
              <button
                onClick={() => {
                  soundEffects.playMenuClick();
                  onSelectExhibit(prevExhibit);
                }}
                className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                title={`Previous: ${prevExhibit.title}`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}
            {nextExhibit && (
              <button
                onClick={() => {
                  soundEffects.playMenuClick();
                  onSelectExhibit(nextExhibit);
                }}
                className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                title={`Next: ${nextExhibit.title}`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={() => {
                soundEffects.playMenuClick();
                onClose();
              }}
              className="p-2 rounded-lg bg-red-950/40 hover:bg-red-900/60 border border-red-500/40 text-red-300 hover:text-white transition-colors ml-2"
              title="Close [ESC]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Famous Caster Commentary Callout */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-yellow-950/30 to-slate-900/50 border-l-4 border-cs-gold flex items-start gap-4">
            <Quote className="w-7 h-7 text-cs-gold shrink-0 mt-1" />
            <div>
              <p className="text-base md:text-lg font-bold text-yellow-200 italic">
                {exhibit.quote}
              </p>
              <p className="text-xs text-slate-400 font-mono mt-1">
                🎙️ Commentary by <span className="text-slate-200 font-semibold">{exhibit.commentators}</span>
              </p>
            </div>
          </div>

          {/* Video Theater & Match Overview Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left 2 Cols: High-Def Video Stream Theater */}
            <div className="lg:col-span-2 flex flex-col space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-cs-neon uppercase flex items-center gap-1.5">
                  <Play className="w-3.5 h-3.5 fill-cs-neon" />
                  TOURNAMENT BROADCAST THEATER
                </span>
                <span className="text-xs font-mono text-slate-400">
                  FINAL: <strong className="text-white">{exhibit.rosterWinner.score}</strong>
                </span>
              </div>

              {/* Responsive Video Container */}
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black border border-slate-800 shadow-2xl group">
                {exhibit.videoEmbedId ? (
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube-nocookie.com/embed/${exhibit.videoEmbedId}?autoplay=1&mute=0&rel=0`}
                    title={exhibit.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                    <Trophy className="w-12 h-12 text-cs-gold mb-2" />
                    <p className="text-slate-300 font-medium">Broadcast Reel Ready</p>
                  </div>
                )}
              </div>

              {/* Historical Narrative Story */}
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-display mb-1 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cs-gold" />
                  The Match Story & Significance
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {exhibit.story}
                </p>
              </div>
            </div>

            {/* Right 1 Col: Key Match Statistics & Valve Graffiti */}
            <div className="space-y-4">
              
              {/* Match Stats Box */}
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-cs-gold" />
                  LEGENDARY MILESTONE METRICS
                </h3>
                <div className="space-y-2.5">
                  {exhibit.stats.map((st, idx) => (
                    <div key={idx} className="flex items-center justify-between py-1.5 border-b border-slate-800/80 last:border-0">
                      <span className="text-xs text-slate-400">{st.label}</span>
                      <span className="text-xs font-mono font-bold text-yellow-400 bg-slate-800/80 px-2 py-0.5 rounded">
                        {st.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Official Valve In-Game Graffiti Tribute */}
              {exhibit.graffitiTitle && (
                <div className="p-4 rounded-xl bg-yellow-950/20 border border-yellow-500/30">
                  <span className="text-[10px] font-mono text-yellow-400 uppercase tracking-widest font-bold block mb-1">
                    🎨 VALVE IN-GAME GRAFFITI TRIBUTE
                  </span>
                  <h4 className="text-sm font-bold text-white">
                    {exhibit.graffitiTitle}
                  </h4>
                  <p className="text-xs text-slate-300 mt-1 leading-normal">
                    {exhibit.graffitiDescription}
                  </p>
                </div>
              )}

              {/* Game Impact */}
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <span className="text-[10px] font-mono text-cs-neon uppercase tracking-widest font-bold block mb-1">
                  ⚡ LASTING ESPORTS IMPACT
                </span>
                <p className="text-xs text-slate-300 leading-normal">
                  {exhibit.gameImpact}
                </p>
              </div>
            </div>
          </div>

          {/* 5-Man Winning Roster Showcase */}
          <div className="border-t border-slate-800 pt-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Users className="w-4 h-4 text-cs-neon" />
                {exhibit.rosterWinner.teamName} — Champion Lineup
              </h3>
              <span className="text-xs font-mono text-cs-gold bg-yellow-950/40 border border-yellow-500/30 px-2.5 py-0.5 rounded-full">
                5-MAN ROSTER
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {exhibit.rosterWinner.players.map((player) => (
                <div
                  key={player.nickname}
                  className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-cs-gold/50 transition-all group"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-base font-black text-white group-hover:text-yellow-300 font-display">
                      {player.nickname}
                    </span>
                    <span className="text-xs px-1.5 py-0.5 rounded bg-slate-800 font-mono text-slate-300" title={player.country}>
                      {player.countryCode}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 truncate">{player.realName}</div>
                  <div className="text-[11px] font-mono text-cs-neon mt-1">{player.role}</div>
                  
                  {player.highlightStats && (
                    <div className="text-[10px] text-yellow-400/90 font-mono mt-2 pt-2 border-t border-slate-800/80">
                      {player.highlightStats}
                    </div>
                  )}

                  {player.hltvRating && (
                    <div className="text-[10px] text-slate-400 font-mono mt-1 flex justify-between">
                      <span>HLTV Rating:</span>
                      <strong className="text-emerald-400">{player.hltvRating.toFixed(2)}</strong>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
