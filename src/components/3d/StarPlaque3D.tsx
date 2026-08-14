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
    depth: 0.05,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.02,
    bevelThickness: 0.02
  }), []);

  const starColor = isSelected ? '#ffffff' : isNearby ? '#ffd32a' : '#e58e26';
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
        <planeGeometry args={[3.4, 3.4]} />
        <meshStandardMaterial 
          color="#161d2b" 
          roughness={0.3} 
          metalness={0.4}
        />
      </mesh>

      {/* Brass Outer Border Rim */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <ringGeometry args={[1.35, 1.45, 48]} />
        <meshBasicMaterial 
          color={isNearby ? rimGlowColor : '#f1c40f'} 
        />
      </mesh>

      {/* Inlaid Extruded 3D Gold Star */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, 0.02, 0]}
      >
        <extrudeGeometry args={[starShape, extrudeSettings]} />
        <meshStandardMaterial 
          color={starColor} 
          metalness={0.9} 
          roughness={0.2}
          emissive={starColor}
          emissiveIntensity={isNearby ? 0.6 : 0.25}
        />
      </mesh>

      {/* Star Center Medal */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.08, 0]}>
        <circleGeometry args={[0.24, 32]} />
        <meshStandardMaterial color="#0b0e14" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Star Number Badge */}
      <Text
        position={[0, 0.09, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.16}
        color="#f1c40f"
        anchorX="center"
        anchorY="middle"
      >
        {`#${exhibit.starIndex}`}
      </Text>

      {/* Player / Team Inscribed Brass Name Text */}
      <Text
        position={[0, 0.08, 1.0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.24}
        color={isNearby ? '#ffffff' : '#f1c40f'}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.06}
      >
        {exhibit.playerOrTeam.toUpperCase()}
      </Text>

      {/* Year & Tournament Inscription */}
      <Text
        position={[0, 0.08, 1.35]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.14}
        color="#cbd5e1"
        anchorX="center"
        anchorY="middle"
      >
        {`${exhibit.year} • ${exhibit.tournament}`}
      </Text>

      {/* Proximity Light Halo */}
      <pointLight 
        position={[0, 0.8, 0]} 
        color={rimGlowColor} 
        intensity={isNearby ? 4.5 : 1.5} 
        distance={6} 
      />
    </group>
  );
};
