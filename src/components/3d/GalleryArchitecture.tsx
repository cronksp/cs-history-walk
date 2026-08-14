import React from 'react';
import { Text } from '@react-three/drei';
import { ERAS } from '../../data/timeline';

export const GalleryArchitecture: React.FC = () => {
  const corridorLength = 200; // Z from +10 to -190
  const corridorWidth = 14;

  // Generate architectural pillars along both sides every 12 units
  const pillarZPositions: number[] = [];
  for (let z = 5; z >= -185; z -= 12) {
    pillarZPositions.push(z);
  }

  return (
    <group>
      {/* Main Walkway Floor */}
      <mesh position={[0, -0.05, -90]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[corridorWidth, corridorLength]} />
        <meshStandardMaterial 
          color="#080b11" 
          roughness={0.15} 
          metalness={0.6} 
        />
      </mesh>

      {/* Center Golden Walkway Inlay Strip */}
      <mesh position={[0, 0.001, -90]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.2, corridorLength]} />
        <meshStandardMaterial 
          color="#0d111a" 
          roughness={0.25} 
          metalness={0.4} 
        />
      </mesh>

      {/* Left Golden Neon Runner */}
      <mesh position={[-2.15, 0.006, -90]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.08, corridorLength]} />
        <meshStandardMaterial 
          color="#f1c40f" 
          emissive="#f1c40f" 
          emissiveIntensity={1.8} 
        />
      </mesh>

      {/* Right Golden Neon Runner */}
      <mesh position={[2.15, 0.006, -90]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.08, corridorLength]} />
        <meshStandardMaterial 
          color="#f1c40f" 
          emissive="#f1c40f" 
          emissiveIntensity={1.8} 
        />
      </mesh>

      {/* Outer Cyan Cyber Trim Left */}
      <mesh position={[-6.8, 0.006, -90]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.08, corridorLength]} />
        <meshStandardMaterial 
          color="#00d2d3" 
          emissive="#00d2d3" 
          emissiveIntensity={1.4} 
        />
      </mesh>

      {/* Outer Cyan Cyber Trim Right */}
      <mesh position={[6.8, 0.006, -90]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.08, corridorLength]} />
        <meshStandardMaterial 
          color="#00d2d3" 
          emissive="#00d2d3" 
          emissiveIntensity={1.4} 
        />
      </mesh>

      {/* Gallery Side Walls */}
      {/* Left Wall */}
      <mesh position={[-7, 4, -90]}>
        <boxGeometry args={[0.4, 8, corridorLength]} />
        <meshStandardMaterial color="#0c1018" roughness={0.7} metalness={0.3} />
      </mesh>
      {/* Right Wall */}
      <mesh position={[7, 4, -90]}>
        <boxGeometry args={[0.4, 8, corridorLength]} />
        <meshStandardMaterial color="#0c1018" roughness={0.7} metalness={0.3} />
      </mesh>

      {/* Entrance Wall (+10) */}
      <mesh position={[0, 4, 10]}>
        <boxGeometry args={[corridorWidth, 8, 0.4]} />
        <meshStandardMaterial color="#0c1018" roughness={0.7} metalness={0.3} />
      </mesh>
      {/* Back Wall (-190) */}
      <mesh position={[0, 4, -190]}>
        <boxGeometry args={[corridorWidth, 8, 0.4]} />
        <meshStandardMaterial color="#0c1018" roughness={0.7} metalness={0.3} />
      </mesh>

      {/* Ceiling Trusses */}
      <mesh position={[0, 8, -90]}>
        <boxGeometry args={[corridorWidth, 0.4, corridorLength]} />
        <meshStandardMaterial color="#05070c" roughness={0.9} />
      </mesh>

      {/* Architectural Pillars along corridor */}
      {pillarZPositions.map((z) => (
        <group key={`pillars-${z}`}>
          {/* Left Pillar */}
          <mesh position={[-6.2, 4, z]}>
            <boxGeometry args={[0.8, 8, 0.8]} />
            <meshStandardMaterial color="#141a26" roughness={0.4} metalness={0.6} />
          </mesh>
          <mesh position={[-6.2, 4, z]}>
            <boxGeometry args={[0.85, 0.15, 0.85]} />
            <meshStandardMaterial color="#00d2d3" emissive="#00d2d3" emissiveIntensity={0.8} />
          </mesh>

          {/* Right Pillar */}
          <mesh position={[6.2, 4, z]}>
            <boxGeometry args={[0.8, 8, 0.8]} />
            <meshStandardMaterial color="#141a26" roughness={0.4} metalness={0.6} />
          </mesh>
          <mesh position={[6.2, 4, z]}>
            <boxGeometry args={[0.85, 0.15, 0.85]} />
            <meshStandardMaterial color="#00d2d3" emissive="#00d2d3" emissiveIntensity={0.8} />
          </mesh>

          {/* Ceiling Cross Beams */}
          <mesh position={[0, 7.6, z]}>
            <boxGeometry args={[corridorWidth - 1, 0.3, 0.4]} />
            <meshStandardMaterial color="#1a202c" metalness={0.8} />
          </mesh>
        </group>
      ))}

      {/* Era Portal Arches */}
      {ERAS.map((era) => (
        <group key={`arch-${era.id}`} position={[0, 0, era.wingZStart]}>
          {/* Overhead Portal Arch Frame */}
          <mesh position={[0, 6.2, 0]}>
            <boxGeometry args={[corridorWidth - 0.5, 1.2, 0.6]} />
            <meshStandardMaterial color="#161d2a" metalness={0.8} />
          </mesh>

          {/* Era Glow Strip */}
          <mesh position={[0, 5.5, 0]}>
            <boxGeometry args={[corridorWidth - 1, 0.15, 0.65]} />
            <meshStandardMaterial 
              color={era.themeColor} 
              emissive={era.themeColor} 
              emissiveIntensity={2.5} 
            />
          </mesh>

          {/* Overhead Era Title Billboard */}
          <Text
            position={[0, 6.35, 0.35]}
            fontSize={0.4}
            color="#ffffff"
            font="https://fonts.gstatic.com/s/orbitron/v31/yMJMMIlz5nvII3ac6jK7vA.woff"
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.12}
          >
            {era.name.toUpperCase()}
          </Text>

          <Text
            position={[0, 5.85, 0.35]}
            fontSize={0.2}
            color={era.themeColor}
            anchorX="center"
            anchorY="middle"
          >
            {`${era.years} • ${era.tagline}`}
          </Text>
        </group>
      ))}
    </group>
  );
};
