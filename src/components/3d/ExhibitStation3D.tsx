import React from 'react';
import { Text } from '@react-three/drei';
import { MajorTournamentExhibit } from '../../types';
import { TrophyModel3D } from './TrophyModel3D';

interface ExhibitStation3DProps {
  exhibit: MajorTournamentExhibit;
  isSelected: boolean;
  isNearby: boolean;
  onSelect: (exhibit: MajorTournamentExhibit) => void;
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
        <cylinderGeometry args={[0.9, 1.1, 0.9, 24]} />
        <meshStandardMaterial 
          color="#151b26" 
          roughness={0.4} 
          metalness={0.4} 
        />
      </mesh>

      {/* Top Brushed Brass Trim */}
      <mesh position={[0, 0.91, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.82, 0.9, 32]} />
        <meshStandardMaterial color="#c59b27" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* 3D Major Trophy / Weapon Display */}
      <group position={[0, 1.8, 0]}>
        <TrophyModel3D 
          type={exhibit.trophyModelType || 'trophy'} 
          color="#f1c40f" 
          isHovered={isNearby || isSelected} 
        />
      </group>

      {/* Museum Gallery Information Plaque */}
      <group position={[0, 3.2, 0]}>
        {/* Plaque Backing */}
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[3.2, 1.4]} />
          <meshStandardMaterial 
            color="#0f1420" 
            roughness={0.3} 
            metalness={0.5}
          />
        </mesh>

        {/* Brass Border Rim */}
        <mesh position={[0, 0, 0.005]}>
          <planeGeometry args={[3.24, 1.44]} />
          <meshBasicMaterial color={isNearby ? '#f1c40f' : '#84651e'} wireframe />
        </mesh>

        {/* Tournament Name */}
        <Text
          position={[0, 0.45, 0.02]}
          fontSize={0.16}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          maxWidth={3.0}
          textAlign="center"
          letterSpacing={0.04}
        >
          {exhibit.name.toUpperCase()}
        </Text>

        {/* Grand Final Matchup & Score */}
        <Text
          position={[0, 0.14, 0.02]}
          fontSize={0.13}
          color="#f5cd79"
          anchorX="center"
          anchorY="middle"
        >
          {`FINAL: ${exhibit.championTeam} ${exhibit.seriesScore} ${exhibit.runnerUpTeam}`}
        </Text>

        {/* Official MVP Award */}
        <Text
          position={[0, -0.14, 0.02]}
          fontSize={0.11}
          color="#cbd5e1"
          anchorX="center"
          anchorY="middle"
        >
          {`OFFICIAL MVP: ${exhibit.officialMvp.nickname} (${exhibit.officialMvp.country}) • RATING ${exhibit.officialMvp.tournamentRating.toFixed(2)}`}
        </Text>

        {/* Action Callout */}
        <Text
          position={[0, -0.45, 0.02]}
          fontSize={0.11}
          color={isNearby ? '#f1c40f' : '#64748b'}
          anchorX="center"
          anchorY="middle"
        >
          {isNearby ? '▶ CLICK OR PRESS [E] TO INSPECT MATCH & ROSTER' : 'APPROACH TO INSPECT'}
        </Text>
      </group>
    </group>
  );
};
