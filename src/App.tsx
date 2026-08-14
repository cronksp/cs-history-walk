import React, { useState, useCallback } from 'react';
import { MuseumScene } from './components/3d/MuseumScene';
import { NavigationOverlay } from './components/hud/NavigationOverlay';
import { TimelineBar } from './components/hud/TimelineBar';
import { RadarMap } from './components/hud/RadarMap';
import { ExhibitModal } from './components/hud/ExhibitModal';
import { ExhibitMoment } from './types';
import { soundEffects } from './components/hud/SoundEffects';

export const App: React.FC = () => {
  const [selectedExhibit, setSelectedExhibit] = useState<ExhibitMoment | null>(null);
  const [nearbyExhibit, setNearbyExhibit] = useState<ExhibitMoment | null>(null);
  const [cameraMode, setCameraMode] = useState<'fps' | 'tps'>('fps');
  const [isMuted, setIsMuted] = useState(false);
  const [targetZPosition, setTargetZPosition] = useState<number | null>(null);

  const handleToggleMute = useCallback(() => {
    const nextMuted = soundEffects.toggleMute();
    setIsMuted(nextMuted);
  }, []);

  const handleToggleCameraMode = useCallback(() => {
    setCameraMode((prev) => (prev === 'fps' ? 'tps' : 'fps'));
  }, []);

  const handleSelectExhibit = useCallback((exhibit: ExhibitMoment) => {
    soundEffects.playInspectSwoosh();
    setSelectedExhibit(exhibit);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedExhibit(null);
  }, []);

  const handleFlyToZ = useCallback((z: number) => {
    setTargetZPosition(z);
  }, []);

  const handleFlyThroughComplete = useCallback(() => {
    setTargetZPosition(null);
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#06090f] text-slate-100 select-none">
      {/* 3D Canvas Scene */}
      <MuseumScene
        selectedExhibit={selectedExhibit}
        nearbyExhibit={nearbyExhibit}
        isModalOpen={selectedExhibit !== null}
        cameraMode={cameraMode}
        targetZPosition={targetZPosition}
        onSelectExhibit={handleSelectExhibit}
        onNearbyExhibitChange={setNearbyExhibit}
        onFlyThroughComplete={handleFlyThroughComplete}
      />

      {/* Main HUD Overlays (Hidden while modal is open to maximize viewing area) */}
      {!selectedExhibit && (
        <>
          <NavigationOverlay
            nearbyExhibit={nearbyExhibit}
            cameraMode={cameraMode}
            isMuted={isMuted}
            onToggleCameraMode={handleToggleCameraMode}
            onToggleMute={handleToggleMute}
            onOpenExhibit={handleSelectExhibit}
          />

          {/* Top Right Radar Minimap */}
          <div className="absolute top-20 right-6 z-30 pointer-events-auto hidden md:block">
            <RadarMap
              nearbyExhibit={nearbyExhibit}
              onSelectExhibit={handleSelectExhibit}
              onFlyToZ={handleFlyToZ}
            />
          </div>

          {/* Bottom Timeline Bar */}
          <TimelineBar
            nearbyExhibit={nearbyExhibit}
            onSelectExhibit={handleSelectExhibit}
            onFlyToZ={handleFlyToZ}
          />
        </>
      )}

      {/* Interactive Deep-Dive Modal Theater */}
      <ExhibitModal
        exhibit={selectedExhibit}
        onClose={handleCloseModal}
        onSelectExhibit={handleSelectExhibit}
      />
    </div>
  );
};

export default App;
