import React from 'react';
import { Text } from '@react-three/drei';
import { ERAS } from '../../data/timeline';

export const GalleryArchitecture: React.FC = () => {
  const corridorLength = 220; // Z from +10 to -210
  const corridorWidth = 16;

  // Generate architectural pillars and overhead lights every 14 units
  const stations: number[] = [];
  for (let z = 6; z >= -195; z -= 14) {
    stations.push(z);
  }

  return (
    <group>
      {/* Main Walkway Floor - Polished Cyber Marble */}
      <mesh position={[0, 0, -95]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[corridorWidth, corridorLength]} />
        <meshStandardMaterial 
          color="#0d111a" 
          roughness={0.2} 
          metalness={0.5} 
        />
      </mesh>

      {/* Center Golden Walkway Inlay Strip */}
      <mesh position={[0, 0.01, -95]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.4, corridorLength]} />
        <meshStandardMaterial 
          color="#151b27" 
          roughness={0.3} 
          metalness={0.4} 
        />
      </mesh>

      {/* Glowing Neon Runners (Center Brass) */}
      <mesh position={[-2.2, 0.02, -95]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.12, corridorLength]} />
        <meshBasicMaterial color="#f1c40f" />
      </mesh>
      <mesh position={[2.2, 0.02, -95]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.12, corridorLength]} />
        <meshBasicMaterial color="#f1c40f" />
      </mesh>

      {/* Outer Cyan Cyber Neon Trim */}
      <mesh position={[-7.6, 0.02, -95]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.15, corridorLength]} />
        <meshBasicMaterial color="#00d2d3" />
      </mesh>
      <mesh position={[7.6, 0.02, -95]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.15, corridorLength]} />
        <meshBasicMaterial color="#00d2d3" />
      </mesh>

      {/* Gallery Side Walls */}
      <mesh position={[-8, 4.5, -95]}>
        <boxGeometry args={[0.6, 9, corridorLength]} />
        <meshStandardMaterial color="#111622" roughness={0.6} metalness={0.3} />
      </mesh>
      <mesh position={[8, 4.5, -95]}>
        <boxGeometry args={[0.6, 9, corridorLength]} />
        <meshStandardMaterial color="#111622" roughness={0.6} metalness={0.3} />
      </mesh>

      {/* Wall Accent Horizontal Neon Strips */}
      <mesh position={[-7.68, 2.5, -95]}>
        <boxGeometry args={[0.04, 0.08, corridorLength]} />
        <meshBasicMaterial color="#00d2d3" />
      </mesh>
      <mesh position={[7.68, 2.5, -95]}>
        <boxGeometry args={[0.04, 0.08, corridorLength]} />
        <meshBasicMaterial color="#00d2d3" />
      </mesh>
      <mesh position={[-7.68, 6.0, -95]}>
        <boxGeometry args={[0.04, 0.08, corridorLength]} />
        <meshBasicMaterial color="#f1c40f" />
      </mesh>
      <mesh position={[7.68, 6.0, -95]}>
        <boxGeometry args={[0.04, 0.08, corridorLength]} />
        <meshBasicMaterial color="#f1c40f" />
      </mesh>

      {/* Entrance Wall (+10) */}
      <mesh position={[0, 4.5, 10]}>
        <boxGeometry args={[corridorWidth, 9, 0.5]} />
        <meshStandardMaterial color="#141a28" roughness={0.6} />
      </mesh>
      {/* End Wall (-200) */}
      <mesh position={[0, 4.5, -200]}>
        <boxGeometry args={[corridorWidth, 9, 0.5]} />
        <meshStandardMaterial color="#141a28" roughness={0.6} />
      </mesh>

      {/* Ceiling Structure */}
      <mesh position={[0, 9, -95]}>
        <boxGeometry args={[corridorWidth, 0.4, corridorLength]} />
        <meshStandardMaterial color="#0a0d14" roughness={0.8} />
      </mesh>

      {/* Distributed Corridor Lighting & Crossbeams */}
      {stations.map((z) => (
        <group key={`station-${z}`}>
          {/* Left Pillar */}
          <mesh position={[-7.2, 4.5, z]}>
            <boxGeometry args={[0.9, 9, 0.9]} />
            <meshStandardMaterial color="#1a2232" roughness={0.3} metalness={0.6} />
          </mesh>
          <mesh position={[-6.7, 4.5, z]}>
            <boxGeometry args={[0.08, 8.8, 0.7]} />
            <meshBasicMaterial color="#00d2d3" />
          </mesh>

          {/* Right Pillar */}
          <mesh position={[7.2, 4.5, z]}>
            <boxGeometry args={[0.9, 9, 0.9]} />
            <meshStandardMaterial color="#1a2232" roughness={0.3} metalness={0.6} />
          </mesh>
          <mesh position={[6.7, 4.5, z]}>
            <boxGeometry args={[0.08, 8.8, 0.7]} />
            <meshBasicMaterial color="#00d2d3" />
          </mesh>

          {/* Overhead Ceiling Cross Beam */}
          <mesh position={[0, 8.4, z]}>
            <boxGeometry args={[corridorWidth - 1, 0.4, 0.5]} />
            <meshStandardMaterial color="#1e2738" metalness={0.8} />
          </mesh>

          {/* Overhead Fluorescent Light Bar */}
          <mesh position={[0, 8.1, z]}>
            <boxGeometry args={[8, 0.08, 0.15]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>

          {/* Distributed Point Light along the gallery path */}
          <pointLight 
            position={[0, 6.5, z]} 
            color="#ecf0f1" 
            intensity={2.8} 
            distance={22} 
            decay={2}
          />
        </group>
      ))}

      {/* Era Portal Gateway Arches */}
      {ERAS.map((era) => (
        <group key={`arch-${era.id}`} position={[0, 0, era.wingZStart]}>
          {/* Overhead Gateway Arch Frame */}
          <mesh position={[0, 6.8, 0]}>
            <boxGeometry args={[corridorWidth - 0.4, 1.4, 0.8]} />
            <meshStandardMaterial color="#1e2638" metalness={0.8} roughness={0.2} />
          </mesh>

          {/* Era High-Intensity Glow Bar */}
          <mesh position={[0, 6.0, 0]}>
            <boxGeometry args={[corridorWidth - 1, 0.22, 0.85]} />
            <meshBasicMaterial color={era.themeColor} />
          </mesh>

          {/* Gateway Spotlights */}
          <pointLight 
            position={[0, 5.5, 1]} 
            color={era.themeColor} 
            intensity={4.5} 
            distance={16} 
          />

          {/* Era Title Text (No external font dependency to prevent suspension) */}
          <Text
            position={[0, 7.0, 0.45]}
            fontSize={0.45}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.08}
          >
            {era.name.toUpperCase()}
          </Text>

          <Text
            position={[0, 6.4, 0.45]}
            fontSize={0.22}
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
