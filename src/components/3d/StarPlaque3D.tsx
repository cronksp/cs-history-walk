import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Text } from '@react-three/drei';
import { MajorTournamentExhibit } from '../../types';

interface StarPlaque3DProps {
  exhibit: MajorTournamentExhibit;
  isSelected: boolean;
  isNearby: boolean;
  onSelect: (exhibit: MajorTournamentExhibit) => void;
}

export const StarPlaque3D: React.FC<StarPlaque3DProps> = ({
  exhibit,
  isSelected,
  isNearby,
  onSelect
}) => {
  // 5-pointed star geometry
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
    bevelEnabled: false
  }), []);

  const brassColor = isNearby || isSelected ? '#f5cd79' : '#d4af37';
  const plaqueBaseColor = isNearby ? '#1c2436' : '#141a26';

  return (
    <group 
      position={[exhibit.position3D[0], 0.02, exhibit.position3D[2]]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(exhibit);
      }}
    >
      {/* Outer Terrazzo Plaque Base */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[3.4, 3.4]} />
        <meshStandardMaterial 
          color={plaqueBaseColor} 
          roughness={0.3} 
          metalness={0.4}
        />
      </mesh>

      {/* Brushed Brass Outer Rim */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <ringGeometry args={[1.36, 1.44, 48]} />
        <meshStandardMaterial 
          color={brassColor} 
          metalness={0.9} 
          roughness={0.2}
          emissive={isNearby ? '#84651e' : '#000000'}
        />
      </mesh>

      {/* Inlaid Extruded 3D Brass Star */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, 0.015, 0]}
      >
        <extrudeGeometry args={[starShape, extrudeSettings]} />
        <meshStandardMaterial 
          color={brassColor} 
          metalness={0.92} 
          roughness={0.18}
          emissive={isNearby ? '#594413' : '#000000'}
        />
      </mesh>

      {/* Center Major Shield */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.065, 0]}>
        <circleGeometry args={[0.24, 32]} />
        <meshStandardMaterial color="#0c1018" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Major Number Inscription */}
      <Text
        position={[0, 0.075, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.16}
        color="#f1c40f"
        anchorX="center"
        anchorY="middle"
      >
        {`M#${exhibit.majorNumber}`}
      </Text>

      {/* Champion Team Inscribed Text */}
      <Text
        position={[0, 0.07, 0.95]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.24}
        color={isNearby ? '#ffffff' : '#f5cd79'}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.06}
      >
        {exhibit.championTeam.toUpperCase()}
      </Text>

      {/* Tournament Name & Location */}
      <Text
        position={[0, 0.07, 1.3]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.13}
        color="#94a3b8"
        anchorX="center"
        anchorY="middle"
      >
        {`${exhibit.year} • ${exhibit.name}`}
      </Text>
    </group>
  );
};
