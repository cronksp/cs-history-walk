import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Text } from '@react-three/drei';
import { ExhibitMoment } from '../../types';

interface StarPlaque3DProps {
  exhibit: ExhibitMoment;
  isSelected: boolean;
  isNearby: boolean;
  onSelect: (exhibit: ExhibitMoment) => void;
}

export const StarPlaque3D: React.FC<StarPlaque3DProps> = ({
  exhibit,
  isSelected,
  isNearby,
  onSelect
}) => {
  // Create 5-pointed star 2D shape for extrusion
  const starShape = useMemo(() => {
    const shape = new THREE.Shape();
    const points = 5;
    const outerRadius = 0.95;
    const innerRadius = 0.42;

    for (let i = 0; i < points * 2; i++) {
      const radius = i % 2 === 0 ? outerRadius : innerRadius;
      const angle = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();
    return shape;
  }, []);

  const extrudeSettings = useMemo(() => ({
    depth: 0.04,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.02,
    bevelThickness: 0.02
  }), []);

  const starColor = isSelected ? '#ffffff' : isNearby ? '#ffd32a' : '#d4af37';
  const rimGlowColor = exhibit.colorAccent || '#f1c40f';

  return (
    <group 
      position={[exhibit.position3D[0], 0.02, exhibit.position3D[2]]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(exhibit);
      }}
    >
      {/* Outer Square Terrazzo Plaque Frame */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[3.2, 3.2]} />
        <meshStandardMaterial 
          color="#0f131a" 
          roughness={0.4} 
          metalness={0.2}
        />
      </mesh>

      {/* Brass Outer Border Rim */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <ringGeometry args={[1.35, 1.42, 64]} />
        <meshStandardMaterial 
          color={isNearby ? rimGlowColor : '#c59b27'} 
          metalness={0.9} 
          roughness={0.15}
          emissive={isNearby ? rimGlowColor : '#000000'}
          emissiveIntensity={isNearby ? 0.6 : 0}
        />
      </mesh>

      {/* Inlaid Extruded 3D Gold Star */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, 0.015, 0]}
      >
        <extrudeGeometry args={[starShape, extrudeSettings]} />
        <meshStandardMaterial 
          color={starColor} 
          metalness={0.92} 
          roughness={0.18}
          emissive={isNearby ? '#f1c40f' : '#000000'}
          emissiveIntensity={isNearby ? 0.35 : 0}
        />
      </mesh>

      {/* Star Center Medal */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.065, 0]}>
        <circleGeometry args={[0.22, 32]} />
        <meshStandardMaterial color="#2d3436" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Star Number Badge */}
      <Text
        position={[0, 0.07, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.14}
        color="#f1c40f"
        font="https://fonts.gstatic.com/s/orbitron/v31/yMJMMIlz5nvII3ac6jK7vA.woff"
        anchorX="center"
        anchorY="middle"
      >
        {`#${exhibit.starIndex}`}
      </Text>

      {/* Player / Team Inscribed Brass Name Text */}
      <Text
        position={[0, 0.065, 0.9]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.22}
        color={isNearby ? '#ffffff' : '#f1c40f'}
        font="https://fonts.gstatic.com/s/orbitron/v31/yMJMMIlz5nvII3ac6jK7vA.woff"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.08}
      >
        {exhibit.playerOrTeam.toUpperCase()}
      </Text>

      {/* Year & Tournament Inscription */}
      <Text
        position={[0, 0.065, 1.2]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.12}
        color="#a4b0be"
        anchorX="center"
        anchorY="middle"
      >
        {`${exhibit.year} • ${exhibit.tournament}`}
      </Text>

      {/* Proximity Light Halo */}
      {isNearby && (
        <pointLight 
          position={[0, 0.5, 0]} 
          color={rimGlowColor} 
          intensity={2.0} 
          distance={4} 
        />
      )}
    </group>
  );
};
