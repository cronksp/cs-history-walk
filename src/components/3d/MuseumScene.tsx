import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { MAJOR_EXHIBITS } from '../../data/majors';
import { MajorTournamentExhibit } from '../../types';
import { GalleryArchitecture } from './GalleryArchitecture';
import { StarPlaque3D } from './StarPlaque3D';
import { ExhibitStation3D } from './ExhibitStation3D';
import { CharacterController } from './CharacterController';

interface MuseumSceneProps {
  selectedExhibit: MajorTournamentExhibit | null;
  nearbyExhibit: MajorTournamentExhibit | null;
  isModalOpen: boolean;
  cameraMode: 'fps' | 'tps';
  targetZPosition: number | null;
  onSelectExhibit: (exhibit: MajorTournamentExhibit) => void;
  onNearbyExhibitChange: (exhibit: MajorTournamentExhibit | null) => void;
  onFlyThroughComplete: () => void;
}

export const MuseumScene: React.FC<MuseumSceneProps> = ({
  selectedExhibit,
  nearbyExhibit,
  isModalOpen,
  cameraMode,
  targetZPosition,
  onSelectExhibit,
  onNearbyExhibitChange,
  onFlyThroughComplete
}) => {
  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isModalOpen) {
      const canvasEl = e.currentTarget.querySelector('canvas');
      if (canvasEl && document.pointerLockElement !== canvasEl) {
        canvasEl.requestPointerLock();
      }
    }
  };

  return (
    <div className="w-full h-full relative" onClick={handleCanvasClick}>
      <Canvas
        camera={{ position: [0, 1.8, 4], fov: 68, near: 0.1, far: 400 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        {/* Gallery Background and subtle distant fog */}
        <color attach="background" args={['#0e131d']} />
        <fog attach="fog" args={['#0e131d', 60, 300]} />

        {/* High-Performance Master Museum Lights (Zero heavy point lights) */}
        <ambientLight intensity={1.6} />
        <directionalLight 
          position={[5, 25, 10]} 
          intensity={1.8} 
          color="#ffffff" 
        />
        <directionalLight 
          position={[-5, 20, -100]} 
          intensity={1.4} 
          color="#fdfcf0" 
        />
        <directionalLight 
          position={[0, 15, -180]} 
          intensity={1.2} 
          color="#e2e8f0" 
        />

        <Suspense fallback={null}>
          {/* Main Museum Architecture */}
          <GalleryArchitecture />

          {/* Render All Major Walk of Fame Stars and Exhibit Plinths */}
          {MAJOR_EXHIBITS.map((exhibit) => {
            const isSelected = selectedExhibit?.id === exhibit.id;
            const isNearby = nearbyExhibit?.id === exhibit.id;

            return (
              <group key={exhibit.id}>
                {/* 3D Floor Brass Star Plaque */}
                <StarPlaque3D
                  exhibit={exhibit}
                  isSelected={isSelected}
                  isNearby={isNearby}
                  onSelect={onSelectExhibit}
                />

                {/* 3D Museum Pedestal & Info */}
                <ExhibitStation3D
                  exhibit={exhibit}
                  isSelected={isSelected}
                  isNearby={isNearby}
                  onSelect={onSelectExhibit}
                />
              </group>
            );
          })}

          {/* Character Controller */}
          <CharacterController
            isModalOpen={isModalOpen}
            cameraMode={cameraMode}
            onNearbyExhibitChange={onNearbyExhibitChange}
            onOpenExhibit={onSelectExhibit}
            targetZPosition={targetZPosition}
            onFlyThroughComplete={onFlyThroughComplete}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};
