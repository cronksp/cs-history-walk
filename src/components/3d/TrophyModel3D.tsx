import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface TrophyModelProps {
  type?: 'trophy' | 'awp' | 'deagle' | 'knife' | 'ak47';
  color?: string;
  isHovered?: boolean;
}

export const TrophyModel3D: React.FC<TrophyModelProps> = ({
  type = 'trophy',
  color = '#f1c40f',
  isHovered = false
}) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Gentle idle spin and floating levitation
      const speed = isHovered ? 2.5 : 1.0;
      groupRef.current.rotation.y += delta * 0.8 * speed;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      {type === 'trophy' && (
        <group scale={[0.8, 0.8, 0.8]}>
          {/* Base */}
          <mesh position={[0, -0.6, 0]}>
            <cylinderGeometry args={[0.5, 0.65, 0.25, 32]} />
            <meshStandardMaterial color="#1a1c23" metalness={0.9} roughness={0.2} />
          </mesh>
          {/* Stem */}
          <mesh position={[0, -0.2, 0]}>
            <cylinderGeometry args={[0.15, 0.35, 0.6, 16]} />
            <meshStandardMaterial color={color} metalness={0.95} roughness={0.15} />
          </mesh>
          {/* Cup Bowl */}
          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.65, 0.2, 0.8, 32, 1, true]} />
            <meshStandardMaterial color={color} metalness={0.95} roughness={0.15} side={THREE.DoubleSide} />
          </mesh>
          {/* Handles */}
          <mesh position={[0.6, 0.4, 0]} rotation={[0, 0, Math.PI / 4]}>
            <torusGeometry args={[0.25, 0.05, 16, 32, Math.PI]} />
            <meshStandardMaterial color={color} metalness={0.95} roughness={0.15} />
          </mesh>
          <mesh position={[-0.6, 0.4, 0]} rotation={[0, 0, -Math.PI / 4]}>
            <torusGeometry args={[0.25, 0.05, 16, 32, Math.PI]} />
            <meshStandardMaterial color={color} metalness={0.95} roughness={0.15} />
          </mesh>
          {/* Center CS Major Star */}
          <mesh position={[0, 0.35, 0]}>
            <octahedronGeometry args={[0.22, 0]} />
            <meshStandardMaterial color="#ffffff" emissive={color} emissiveIntensity={0.8} />
          </mesh>
        </group>
      )}

      {type === 'awp' && (
        <group scale={[0.7, 0.7, 0.7]} rotation={[0.2, 0, -0.3]}>
          {/* Rifle Body */}
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[1.8, 0.22, 0.14]} />
            <meshStandardMaterial color="#2d3436" metalness={0.8} roughness={0.3} />
          </mesh>
          {/* Barrel */}
          <mesh position={[1.4, 0.04, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.04, 0.04, 1.2, 16]} />
            <meshStandardMaterial color="#111111" metalness={0.9} roughness={0.1} />
          </mesh>
          {/* Scope */}
          <mesh position={[0.1, 0.22, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.09, 0.09, 0.9, 16]} />
            <meshStandardMaterial color="#0984e3" metalness={0.6} roughness={0.2} />
          </mesh>
          {/* Stock */}
          <mesh position={[-1.1, -0.1, 0]}>
            <boxGeometry args={[0.6, 0.3, 0.12]} />
            <meshStandardMaterial color="#00cec9" metalness={0.5} roughness={0.4} />
          </mesh>
          {/* Magazine */}
          <mesh position={[-0.1, -0.3, 0]} rotation={[0, 0, 0.2]}>
            <boxGeometry args={[0.22, 0.45, 0.1]} />
            <meshStandardMaterial color="#636e72" metalness={0.8} roughness={0.3} />
          </mesh>
        </group>
      )}

      {type === 'deagle' && (
        <group scale={[0.9, 0.9, 0.9]} rotation={[0.1, 0, -0.2]}>
          {/* Slide */}
          <mesh position={[0, 0.1, 0]}>
            <boxGeometry args={[0.9, 0.25, 0.2]} />
            <meshStandardMaterial color="#dcdde1" metalness={0.95} roughness={0.1} />
          </mesh>
          {/* Grip */}
          <mesh position={[-0.25, -0.25, 0]} rotation={[0, 0, -0.25]}>
            <boxGeometry args={[0.24, 0.6, 0.18]} />
            <meshStandardMaterial color="#2f3640" metalness={0.4} roughness={0.8} />
          </mesh>
          {/* Trigger Guard */}
          <mesh position={[0.05, -0.12, 0]}>
            <torusGeometry args={[0.12, 0.03, 8, 16, Math.PI]} />
            <meshStandardMaterial color="#718093" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      )}

      {type === 'knife' && (
        <group scale={[0.85, 0.85, 0.85]} rotation={[0, 0, Math.PI / 4]}>
          {/* Curved Blade (Karambit style) */}
          <mesh position={[0.2, 0.3, 0]} rotation={[0, 0, -0.6]}>
            <boxGeometry args={[0.12, 0.7, 0.04]} />
            <meshStandardMaterial color="#e84118" metalness={0.9} roughness={0.2} />
          </mesh>
          {/* Handle */}
          <mesh position={[-0.2, -0.15, 0]} rotation={[0, 0, 0.3]}>
            <cylinderGeometry args={[0.09, 0.09, 0.6, 16]} />
            <meshStandardMaterial color="#2f3640" metalness={0.5} roughness={0.6} />
          </mesh>
          {/* Finger Ring */}
          <mesh position={[-0.32, -0.48, 0]}>
            <torusGeometry args={[0.14, 0.04, 16, 32]} />
            <meshStandardMaterial color="#718093" metalness={0.8} roughness={0.3} />
          </mesh>
        </group>
      )}

      {type === 'ak47' && (
        <group scale={[0.7, 0.7, 0.7]} rotation={[0.2, 0, -0.2]}>
          {/* Receiver */}
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[1.4, 0.2, 0.12]} />
            <meshStandardMaterial color="#353b48" metalness={0.85} roughness={0.3} />
          </mesh>
          {/* Wood Stock */}
          <mesh position={[-0.9, -0.1, 0]}>
            <boxGeometry args={[0.6, 0.28, 0.1]} />
            <meshStandardMaterial color="#c23616" metalness={0.1} roughness={0.7} />
          </mesh>
          {/* Wood Handguard */}
          <mesh position={[0.5, 0, 0]}>
            <boxGeometry args={[0.45, 0.18, 0.14]} />
            <meshStandardMaterial color="#c23616" metalness={0.1} roughness={0.7} />
          </mesh>
          {/* Curved Banana Magazine */}
          <mesh position={[0.1, -0.32, 0]} rotation={[0, 0, -0.3]}>
            <boxGeometry args={[0.18, 0.55, 0.09]} />
            <meshStandardMaterial color="#2f3640" metalness={0.7} roughness={0.4} />
          </mesh>
          {/* Barrel & Flash Hider */}
          <mesh position={[1.1, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.035, 0.035, 0.8, 16]} />
            <meshStandardMaterial color="#192a56" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      )}
    </group>
  );
};
