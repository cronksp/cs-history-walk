import React from 'react';
import { Text } from '@react-three/drei';
import { MAJOR_ERAS } from '../../data/majors';

export const GalleryArchitecture: React.FC = () => {
  const corridorLength = 220; // Z from +10 to -210
  const corridorWidth = 14;

  // Architectural portal beam positions
  const beamPositions: number[] = [0, -50, -100, -150, -200];

  return (
    <group>
      {/* Main Museum Floor - Deep Charcoal Terrazzo Slabs */}
      <mesh position={[0, 0, -95]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[corridorWidth, corridorLength]} />
        <meshStandardMaterial 
          color="#12161f" 
          roughness={0.25} 
          metalness={0.2} 
        />
      </mesh>

      {/* Central Polished Bronze Inlay Runway */}
      <mesh position={[0, 0.005, -95]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.8, corridorLength]} />
        <meshStandardMaterial 
          color="#181e2b" 
          roughness={0.3} 
          metalness={0.3} 
        />
      </mesh>

      {/* Elegant Brass Inlay Edge Strips */}
      <mesh position={[-1.9, 0.01, -95]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.04, corridorLength]} />
        <meshStandardMaterial color="#c59b27" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[1.9, 0.01, -95]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.04, corridorLength]} />
        <meshStandardMaterial color="#c59b27" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Gallery Side Walls - Architectural Dark Granite */}
      <mesh position={[-7, 4.5, -95]}>
        <boxGeometry args={[0.5, 9, corridorLength]} />
        <meshStandardMaterial color="#161b26" roughness={0.7} />
      </mesh>
      <mesh position={[7, 4.5, -95]}>
        <boxGeometry args={[0.5, 9, corridorLength]} />
        <meshStandardMaterial color="#161b26" roughness={0.7} />
      </mesh>

      {/* Wall Baseboards - Brushed Bronze Trim */}
      <mesh position={[-6.7, 0.2, -95]}>
        <boxGeometry args={[0.1, 0.4, corridorLength]} />
        <meshStandardMaterial color="#84651e" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[7, 0.2, -95]}>
        <boxGeometry args={[0.1, 0.4, corridorLength]} />
        <meshStandardMaterial color="#84651e" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Entrance Wall (+10) */}
      <mesh position={[0, 4.5, 10]}>
        <boxGeometry args={[corridorWidth, 9, 0.4]} />
        <meshStandardMaterial color="#141822" roughness={0.6} />
      </mesh>
      {/* End Wall (-205) */}
      <mesh position={[0, 4.5, -205]}>
        <boxGeometry args={[corridorWidth, 9, 0.4]} />
        <meshStandardMaterial color="#141822" roughness={0.6} />
      </mesh>

      {/* Ceiling Structure */}
      <mesh position={[0, 9, -95]}>
        <boxGeometry args={[corridorWidth, 0.4, corridorLength]} />
        <meshStandardMaterial color="#0b0e14" roughness={0.9} />
      </mesh>

      {/* Minimalist Architectural Portal Beams */}
      {beamPositions.map((z) => (
        <group key={`beam-${z}`}>
          {/* Left Column */}
          <mesh position={[-6.5, 4.5, z]}>
            <boxGeometry args={[0.6, 9, 0.6]} />
            <meshStandardMaterial color="#21293a" roughness={0.4} metalness={0.4} />
          </mesh>
          {/* Right Column */}
          <mesh position={[6.5, 4.5, z]}>
            <boxGeometry args={[0.6, 9, 0.6]} />
            <meshStandardMaterial color="#21293a" roughness={0.4} metalness={0.4} />
          </mesh>
          {/* Overhead Cross Beam */}
          <mesh position={[0, 8.5, z]}>
            <boxGeometry args={[corridorWidth - 0.4, 0.5, 0.6]} />
            <meshStandardMaterial color="#21293a" roughness={0.4} metalness={0.4} />
          </mesh>
        </group>
      ))}

      {/* Era Entrance Portals with Clean Museum Typography */}
      {MAJOR_ERAS.map((era) => (
        <group key={`arch-${era.id}`} position={[0, 0, era.wingZStart]}>
          {/* Portal Header Plaque */}
          <mesh position={[0, 7.2, 0.35]}>
            <planeGeometry args={[10, 1.4]} />
            <meshStandardMaterial color="#111622" roughness={0.4} metalness={0.5} />
          </mesh>
          <mesh position={[0, 6.45, 0.36]}>
            <planeGeometry args={[9.6, 0.04]} />
            <meshStandardMaterial color="#c59b27" metalness={0.9} roughness={0.2} />
          </mesh>

          {/* Era Title */}
          <Text
            position={[0, 7.5, 0.4]}
            fontSize={0.38}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.06}
          >
            {era.name.toUpperCase()}
          </Text>

          {/* Era Years & Tagline */}
          <Text
            position={[0, 6.85, 0.4]}
            fontSize={0.2}
            color="#c59b27"
            anchorX="center"
            anchorY="middle"
          >
            {`${era.years} • OFFICIAL VALVE MAJOR CHAMPIONSHIPS`}
          </Text>
        </group>
      ))}
    </group>
  );
};
