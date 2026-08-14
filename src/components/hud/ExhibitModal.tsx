import React, { useEffect } from 'react';
import { X, Trophy, ExternalLink, MapPin, Calendar, Award, ChevronLeft, ChevronRight, BarChart2 } from 'lucide-react';
import { MajorTournamentExhibit } from '../../types';
import { MAJOR_EXHIBITS } from '../../data/majors';
import { soundEffects } from './SoundEffects';

interface ExhibitModalProps {
  exhibit: MajorTournamentExhibit | null;
  onClose: () => void;
  onSelectExhibit: (exhibit: MajorTournamentExhibit) => void;
}

export const ExhibitModal: React.FC<ExhibitModalProps> = ({
  exhibit,
  onClose,
  onSelectExhibit
}) => {
  // Ensure mouse cursor is released and handle ESC
  useEffect(() => {
    if (document.pointerLockElement) {
      document.exitPointerLock();
    }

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

  const currentIndex = MAJOR_EXHIBITS.findIndex((e) => e.id === exhibit.id);
  const prevExhibit = currentIndex > 0 ? MAJOR_EXHIBITS[currentIndex - 1] : null;
  const nextExhibit = currentIndex < MAJOR_EXHIBITS.length - 1 ? MAJOR_EXHIBITS[currentIndex + 1] : null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-black/80 backdrop-blur-md cursor-default select-text"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          soundEffects.playMenuClick();
          onClose();
        }
      }}
    >
      {/* Modal Card Container */}
      <div 
        className="relative w-full max-w-5xl max-h-[90vh] bg-[#111622] border border-[#2d3748] rounded-xl shadow-2xl overflow-hidden flex flex-col cursor-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#21293a] bg-[#0c1018]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#252f44] border border-yellow-500/40 flex items-center justify-center text-yellow-400 font-bold text-sm font-mono">
              #{exhibit.majorNumber}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 font-semibold">
                  VALVE MAJOR CHAMPIONSHIP
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  {exhibit.date}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1 font-mono hidden sm:flex">
                  <MapPin className="w-3.5 h-3.5 text-red-400" />
                  {exhibit.location} ({exhibit.venue})
                </span>
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-white font-sans mt-0.5">
                {exhibit.name}
              </h2>
            </div>
          </div>

          {/* Navigation & Close */}
          <div className="flex items-center gap-2">
            {prevExhibit && (
              <button
                onClick={() => {
                  soundEffects.playMenuClick();
                  onSelectExhibit(prevExhibit);
                }}
                className="p-2 rounded-lg bg-[#1c2436] hover:bg-[#28334b] text-slate-300 hover:text-white transition-colors cursor-pointer"
                title={`Previous: ${prevExhibit.name}`}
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
                className="p-2 rounded-lg bg-[#1c2436] hover:bg-[#28334b] text-slate-300 hover:text-white transition-colors cursor-pointer"
                title={`Next: ${nextExhibit.name}`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={() => {
                soundEffects.playMenuClick();
                onClose();
              }}
              className="p-2 rounded-lg bg-[#1c2436] hover:bg-red-950/60 border border-[#2d3748] hover:border-red-500/40 text-slate-300 hover:text-red-300 transition-colors ml-2 cursor-pointer"
              title="Close [ESC]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Grand Final Summary Banner */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Champion Team */}
            <div className="p-4 rounded-xl bg-[#171e2c] border border-yellow-500/30 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-yellow-500/10 border border-yellow-500/40 flex items-center justify-center shrink-0">
                <Trophy className="w-6 h-6 text-yellow-400" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-yellow-400 uppercase tracking-wider font-semibold">
                  MAJOR CHAMPION
                </span>
                <h3 className="text-lg font-bold text-white">
                  {exhibit.championTeam}
                </h3>
                <p className="text-xs text-slate-400 font-mono">Series: <strong className="text-white">{exhibit.seriesScore}</strong> vs {exhibit.runnerUpTeam}</p>
              </div>
            </div>

            {/* Official MVP */}
            <div className="p-4 rounded-xl bg-[#171e2c] border border-[#2d3748] flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-[#212b3e] border border-slate-600/40 flex items-center justify-center shrink-0">
                <Award className="w-6 h-6 text-yellow-400" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-semibold">
                  OFFICIAL TOURNAMENT MVP
                </span>
                <h3 className="text-lg font-bold text-white">
                  {exhibit.officialMvp.nickname} <span className="text-xs font-normal text-slate-400">({exhibit.officialMvp.country})</span>
                </h3>
                <p className="text-xs text-slate-400 font-mono">HLTV Rating: <strong className="text-emerald-400">{exhibit.officialMvp.tournamentRating.toFixed(2)}</strong> ({exhibit.officialMvp.mvpKills} Kills)</p>
              </div>
            </div>

            {/* Tournament Specs */}
            <div className="p-4 rounded-xl bg-[#171e2c] border border-[#2d3748] flex flex-col justify-center">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-semibold">
                PRIZE POOL & ORGANIZER
              </span>
              <h3 className="text-lg font-bold text-white font-mono">
                {exhibit.prizePool}
              </h3>
              <p className="text-xs text-slate-400 font-mono">{exhibit.organizer} • {exhibit.location}</p>
            </div>
          </div>

          {/* Video Broadcast & Map Breakdown Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            
            {/* Left 3 Cols: Video Stream Reel */}
            <div className="lg:col-span-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-slate-300 font-semibold uppercase flex items-center gap-1.5">
                  <BarChart2 className="w-4 h-4 text-yellow-400" />
                  GRAND FINAL BROADCAST REEL
                </span>
                <a
                  href={exhibit.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-yellow-400 hover:text-yellow-300 flex items-center gap-1 hover:underline cursor-pointer"
                >
                  Watch Full Match on YouTube <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* YouTube Video Container */}
              <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black border border-[#2d3748]">
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${exhibit.youtubeEmbedId}?autoplay=0&rel=0`}
                  title={`${exhibit.name} Grand Final Highlights`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              <div className="p-3.5 rounded-xl bg-[#141a26] border border-[#21293a] text-xs text-slate-300 leading-relaxed">
                <strong className="text-white block mb-0.5">Historical Summary:</strong>
                {exhibit.historicalFact}
              </div>
            </div>

            {/* Right 2 Cols: Grand Final Map Scorelines */}
            <div className="lg:col-span-2 space-y-3">
              <span className="text-xs font-mono text-slate-300 font-semibold uppercase block">
                GRAND FINAL MAP RESULTS
              </span>

              <div className="space-y-2">
                {exhibit.maps.map((m, idx) => {
                  const winnerWon = m.winnerScore > m.runnerUpScore;
                  return (
                    <div 
                      key={idx} 
                      className="p-3.5 rounded-xl bg-[#141a26] border border-[#21293a] flex items-center justify-between"
                    >
                      <div>
                        <div className="text-sm font-bold text-white flex items-center gap-2">
                          <span>Map {idx + 1}: {m.mapName}</span>
                        </div>
                        <span className="text-[11px] font-mono text-slate-400">{m.pickType || 'Tournament Map'}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-base font-mono font-bold">
                          <span className={winnerWon ? 'text-emerald-400' : 'text-slate-400'}>{m.winnerScore}</span>
                          <span className="text-slate-500 mx-1.5">-</span>
                          <span className={!winnerWon ? 'text-emerald-400' : 'text-slate-400'}>{m.runnerUpScore}</span>
                        </div>
                        <span className="text-[10px] font-mono text-slate-500">{m.winnerScore >= 16 ? 'Full Match' : 'Overtime'}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Tournament Meta Box */}
              <div className="p-3.5 rounded-xl bg-[#141a26] border border-[#21293a] space-y-2">
                <div className="flex justify-between text-xs py-1 border-b border-slate-800">
                  <span className="text-slate-400">Champion:</span>
                  <span className="font-semibold text-white">{exhibit.championTeam}</span>
                </div>
                <div className="flex justify-between text-xs py-1 border-b border-slate-800">
                  <span className="text-slate-400">Runner-Up:</span>
                  <span className="font-semibold text-slate-300">{exhibit.runnerUpTeam}</span>
                </div>
                <div className="flex justify-between text-xs py-1 border-b border-slate-800">
                  <span className="text-slate-400">Arena Venue:</span>
                  <span className="font-semibold text-slate-300">{exhibit.venue}</span>
                </div>
                <div className="flex justify-between text-xs py-1">
                  <span className="text-slate-400">Total Prize Purse:</span>
                  <span className="font-semibold text-yellow-400 font-mono">{exhibit.prizePool}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Factual 5-Man Champion Roster Table */}
          <div className="border-t border-[#21293a] pt-5">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3 flex items-center justify-between">
              <span>{exhibit.championTeam} — Champion Roster & Tournament Stats</span>
              <span className="text-xs text-slate-400 font-mono font-normal">Official HLTV Tournament Metrics</span>
            </h3>

            {/* Table of verified player statistics */}
            <div className="overflow-x-auto rounded-xl border border-[#21293a] bg-[#141a26]">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#21293a] bg-[#0f1420] text-slate-400 font-mono text-[11px]">
                    <th className="py-3 px-4">Player</th>
                    <th className="py-3 px-3">Role</th>
                    <th className="py-3 px-3 text-center">HLTV Rating</th>
                    <th className="py-3 px-3 text-center">K-D Diff</th>
                    <th className="py-3 px-3 text-center">ADR</th>
                    <th className="py-3 px-3 text-center">KAST %</th>
                    <th className="py-3 px-3 text-center">Headshot %</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1e2638]">
                  {exhibit.roster.map((player) => (
                    <tr key={player.nickname} className="hover:bg-[#1a2233] transition-colors">
                      <td className="py-3 px-4 font-semibold text-white flex items-center gap-2">
                        <span className="px-1.5 py-0.5 rounded bg-[#212b3e] text-[10px] font-mono text-slate-300">
                          {player.countryCode}
                        </span>
                        <span>{player.nickname}</span>
                        <span className="text-slate-400 font-normal text-[11px] hidden sm:inline">({player.realName})</span>
                        {player.isMvp && (
                          <span className="px-1.5 py-0.5 rounded bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 text-[9px] font-mono font-bold">
                            MVP
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-slate-300 font-mono text-[11px]">{player.role}</td>
                      <td className="py-3 px-3 text-center font-mono font-bold text-emerald-400">{player.rating.toFixed(2)}</td>
                      <td className="py-3 px-3 text-center font-mono text-slate-300">{player.kdDiff}</td>
                      <td className="py-3 px-3 text-center font-mono text-slate-300">{player.adr.toFixed(1)}</td>
                      <td className="py-3 px-3 text-center font-mono text-slate-300">{player.kast.toFixed(1)}%</td>
                      <td className="py-3 px-3 text-center font-mono text-slate-300">{player.headshotPct.toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
