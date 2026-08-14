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
    // Request pointer lock when clicking on canvas if modal is not open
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
        camera={{ position: [0, 1.7, 4], fov: 75, near: 0.1, far: 300 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        {/* Background color and atmospheric fog */}
        <color attach="background" args={['#06090f']} />
        <fog attach="fog" args={['#06090f', 8, 70]} />

        {/* Global Lights */}
        <ambientLight intensity={0.45} />
        <hemisphereLight args={['#2c3e50', '#0a0d14', 0.6]} />
        <directionalLight 
          position={[10, 20, 10]} 
          intensity={0.8} 
          color="#dfe6e9" 
        />
        <directionalLight 
          position={[-10, 15, -50]} 
          intensity={0.5} 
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
