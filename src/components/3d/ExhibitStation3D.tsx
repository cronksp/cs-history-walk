import React from 'react';
import { Text } from '@react-three/drei';
import { ExhibitMoment } from '../../types';
import { TrophyModel3D } from './TrophyModel3D';

interface ExhibitStation3DProps {
  exhibit: ExhibitMoment;
  isSelected: boolean;
  isNearby: boolean;
  onSelect: (exhibit: ExhibitMoment) => void;
}

export const ExhibitStation3D: React.FC<ExhibitStation3DProps> = ({
  exhibit,
  isSelected,
  isNearby,
  onSelect
}) => {
  const [posX, , posZ] = exhibit.position3D;
  const isEven = exhibit.starIndex % 2 === 0;
  const pedestalX = isEven ? posX + 3.6 : posX - 3.6;
  const pedestalZ = posZ;

  return (
    <group 
      position={[pedestalX, 0, pedestalZ]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(exhibit);
      }}
    >
      {/* Museum Pedestal Plinth Base */}
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.95, 1.15, 0.9, 32]} />
        <meshStandardMaterial 
          color="#161d2a" 
          roughness={0.25} 
          metalness={0.7} 
        />
      </mesh>

      {/* Neon Glow Ring on Pedestal */}
      <mesh position={[0, 0.91, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.8, 0.9, 32]} />
        <meshBasicMaterial 
          color={exhibit.colorAccent} 
        />
      </mesh>

      {/* Floating 3D Weapon / Trophy Artifact */}
      <group position={[0, 1.8, 0]}>
        <TrophyModel3D 
          type={exhibit.weaponModelType || 'trophy'} 
          color={exhibit.colorAccent} 
          isHovered={isNearby || isSelected} 
        />
      </group>

      {/* Downward Museum Spotlight */}
      <pointLight 
        position={[0, 3.2, 0]} 
        color={exhibit.colorAccent}
        intensity={isNearby ? 6.0 : 3.0}
        distance={9}
      />

      {/* Floating Holographic Info Banner */}
      <group position={[0, 3.1, 0]}>
        {/* Hologram Backing Glass */}
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[3.0, 1.3]} />
          <meshStandardMaterial 
            color="#0d131f" 
            roughness={0.1} 
            metalness={0.8}
            transparent
            opacity={0.92}
          />
        </mesh>

        {/* Glowing border */}
        <mesh position={[0, 0, 0.01]}>
          <planeGeometry args={[3.06, 1.36]} />
          <meshBasicMaterial 
            color={exhibit.colorAccent} 
            wireframe 
          />
        </mesh>

        {/* Title */}
        <Text
          position={[0, 0.38, 0.03]}
          fontSize={0.17}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          maxWidth={2.8}
          textAlign="center"
        >
          {exhibit.title.toUpperCase()}
        </Text>

        {/* Subtitle / Quote Snippet */}
        <Text
          position={[0, 0.02, 0.03]}
          fontSize={0.11}
          color="#ffd32a"
          anchorX="center"
          anchorY="middle"
          maxWidth={2.7}
          textAlign="center"
        >
          {exhibit.quote}
        </Text>

        {/* Action Prompt */}
        <Text
          position={[0, -0.42, 0.03]}
          fontSize={0.12}
          color={isNearby ? '#00d2d3' : '#94a3b8'}
          anchorX="center"
          anchorY="middle"
        >
          {isNearby ? '▶ PRESS [E] OR CLICK TO OPEN THEATER' : 'WALK CLOSER TO INSPECT'}
        </Text>
      </group>
    </group>
  );
};
