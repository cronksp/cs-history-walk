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
  // Offset the pedestal to the side of the walkway (alternating left/right for an art gallery feel)
  const isEven = exhibit.starIndex % 2 === 0;
  const pedestalX = isEven ? posX + 3.4 : posX - 3.4;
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
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.9, 1.1, 0.8, 32]} />
        <meshStandardMaterial 
          color="#10141e" 
          roughness={0.2} 
          metalness={0.8} 
        />
      </mesh>

      {/* Neon Ring on Pedestal */}
      <mesh position={[0, 0.81, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.78, 0.85, 32]} />
        <meshStandardMaterial 
          color={exhibit.colorAccent} 
          emissive={exhibit.colorAccent}
          emissiveIntensity={isNearby ? 2.5 : 1.0}
        />
      </mesh>

      {/* Floating 3D Weapon / Trophy Artifact */}
      <group position={[0, 1.6, 0]}>
        <TrophyModel3D 
          type={exhibit.weaponModelType || 'trophy'} 
          color={exhibit.colorAccent} 
          isHovered={isNearby || isSelected} 
        />
      </group>

      {/* Downward Museum Spotlight */}
      <spotLight 
        position={[0, 4.5, 0]} 
        target-position={[0, 1.2, 0]}
        color={exhibit.colorAccent}
        intensity={isNearby ? 3.5 : 1.8}
        angle={0.55}
        penumbra={0.6}
        distance={7}
      />

      {/* Floating Holographic Info Banner */}
      <group position={[0, 2.9, 0]}>
        {/* Hologram Backing Glass */}
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[2.8, 1.2]} />
          <meshPhysicalMaterial 
            color="#090d16" 
            transmission={0.6} 
            opacity={0.85} 
            transparent 
            roughness={0.1} 
            metalness={0.1}
          />
        </mesh>

        {/* Glowing border */}
        <mesh position={[0, 0, 0.01]}>
          <planeGeometry args={[2.84, 1.24]} />
          <meshBasicMaterial 
            color={exhibit.colorAccent} 
            wireframe 
            transparent 
            opacity={isNearby ? 0.8 : 0.3} 
          />
        </mesh>

        {/* Title */}
        <Text
          position={[0, 0.35, 0.02]}
          fontSize={0.15}
          color="#ffffff"
          font="https://fonts.gstatic.com/s/orbitron/v31/yMJMMIlz5nvII3ac6jK7vA.woff"
          anchorX="center"
          anchorY="middle"
          maxWidth={2.6}
          textAlign="center"
        >
          {exhibit.title.toUpperCase()}
        </Text>

        {/* Subtitle / Quote Snippet */}
        <Text
          position={[0, 0.02, 0.02]}
          fontSize={0.095}
          color="#ffd32a"
          anchorX="center"
          anchorY="middle"
          maxWidth={2.5}
          textAlign="center"
        >
          {exhibit.quote}
        </Text>

        {/* Action Prompt */}
        <Text
          position={[0, -0.38, 0.02]}
          fontSize={0.11}
          color={isNearby ? '#00d2d3' : '#718093'}
          font="https://fonts.gstatic.com/s/orbitron/v31/yMJMMIlz5nvII3ac6jK7vA.woff"
          anchorX="center"
          anchorY="middle"
        >
          {isNearby ? '▶ PRESS [E] OR CLICK TO ENTER THEATER' : 'WALK CLOSER TO INSPECT'}
        </Text>
      </group>
    </group>
  );
};
