import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { EXHIBITS } from '../../data/exhibits';
import { ExhibitMoment } from '../../types';
import { GalleryArchitecture } from './GalleryArchitecture';
import { StarPlaque3D } from './StarPlaque3D';
import { ExhibitStation3D } from './ExhibitStation3D';
import { CharacterController } from './CharacterController';

interface MuseumSceneProps {
  selectedExhibit: ExhibitMoment | null;
  nearbyExhibit: ExhibitMoment | null;
  isModalOpen: boolean;
  cameraMode: 'fps' | 'tps';
  targetZPosition: number | null;
  onSelectExhibit: (exhibit: ExhibitMoment) => void;
  onNearbyExhibitChange: (exhibit: ExhibitMoment | null) => void;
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
        camera={{ position: [0, 1.8, 4], fov: 70, near: 0.1, far: 500 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        {/* Background color and atmospheric distant fog */}
        <color attach="background" args={['#080c14']} />
        <fog attach="fog" args={['#080c14', 40, 260]} />

        {/* Global Lights */}
        <ambientLight intensity={1.2} />
        <hemisphereLight args={['#384c68', '#0c121e', 1.0]} />
        <directionalLight 
          position={[0, 20, 0]} 
          intensity={1.5} 
          color="#ffffff" 
        />
        <directionalLight 
          position={[0, 15, -80]} 
          intensity={1.2} 
          color="#f1c40f" 
        />
        <directionalLight 
          position={[0, 15, -150]} 
          intensity={1.2} 
          color="#00d2d3" 
        />

        <Suspense fallback={null}>
          {/* Main Museum Architecture & Corridor */}
          <GalleryArchitecture />

          {/* Render All 10 Walk of Fame Stars and Exhibit Pedestals */}
          {EXHIBITS.map((exhibit) => {
            const isSelected = selectedExhibit?.id === exhibit.id;
            const isNearby = nearbyExhibit?.id === exhibit.id;

            return (
              <group key={exhibit.id}>
                {/* 3D Floor Star Plaque */}
                <StarPlaque3D
                  exhibit={exhibit}
                  isSelected={isSelected}
                  isNearby={isNearby}
                  onSelect={onSelectExhibit}
                />

                {/* 3D Exhibit Station Pedestal */}
                <ExhibitStation3D
                  exhibit={exhibit}
                  isSelected={isSelected}
                  isNearby={isNearby}
                  onSelect={onSelectExhibit}
                />
              </group>
            );
          })}

          {/* First/Third Person Character Controller & Fly-through */}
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
