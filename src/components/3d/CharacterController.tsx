import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { EXHIBITS } from '../../data/exhibits';
import { ExhibitMoment } from '../../types';
import { soundEffects } from '../hud/SoundEffects';

interface CharacterControllerProps {
  isModalOpen: boolean;
  cameraMode: 'fps' | 'tps';
  onNearbyExhibitChange: (exhibit: ExhibitMoment | null) => void;
  onOpenExhibit: (exhibit: ExhibitMoment) => void;
  targetZPosition: number | null;
  onFlyThroughComplete: () => void;
}

export const CharacterController: React.FC<CharacterControllerProps> = ({
  isModalOpen,
  cameraMode,
  onNearbyExhibitChange,
  onOpenExhibit,
  targetZPosition,
  onFlyThroughComplete
}) => {
  const { camera, gl } = useThree();
  
  // Position & Velocity State
  const playerPos = useRef(new THREE.Vector3(0, 1.7, 4));
  const velocity = useRef(new THREE.Vector3(0, 0, 0));
  const euler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'));
  
  // Key state
  const keys = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
    sprint: false,
    jump: false
  });

  const isPointerLocked = useRef(false);
  const currentNearbyRef = useRef<ExhibitMoment | null>(null);

  // Setup Keyboard Listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isModalOpen) {
        if (e.code === 'Escape' && currentNearbyRef.current) {
          // Modal will handle escape
        }
        return;
      }

      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          keys.current.forward = true;
          break;
        case 'KeyS':
        case 'ArrowDown':
          keys.current.backward = true;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          keys.current.left = true;
          break;
        case 'KeyD':
        case 'ArrowRight':
          keys.current.right = true;
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
          keys.current.sprint = true;
          break;
        case 'Space':
          keys.current.jump = true;
          break;
        case 'KeyE':
          if (currentNearbyRef.current) {
            soundEffects.playInspectSwoosh();
            onOpenExhibit(currentNearbyRef.current);
          }
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          keys.current.forward = false;
          break;
        case 'KeyS':
        case 'ArrowDown':
          keys.current.backward = false;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          keys.current.left = false;
          break;
        case 'KeyD':
        case 'ArrowRight':
          keys.current.right = false;
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
          keys.current.sprint = false;
          break;
        case 'Space':
          keys.current.jump = false;
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [isModalOpen, onOpenExhibit]);

  // Setup Pointer Lock Mouse Look
  useEffect(() => {
    const domElement = gl.domElement;

    const handlePointerLockChange = () => {
      isPointerLocked.current = document.pointerLockElement === domElement;
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (!isPointerLocked.current || isModalOpen) return;

      const movementX = event.movementX || 0;
      const movementY = event.movementY || 0;

      euler.current.setFromQuaternion(camera.quaternion);
      euler.current.y -= movementX * 0.0022;
      euler.current.x -= movementY * 0.0022;
      euler.current.x = Math.max(-Math.PI / 2.3, Math.min(Math.PI / 2.3, euler.current.x));

      camera.quaternion.setFromEuler(euler.current);
    };

    document.addEventListener('pointerlockchange', handlePointerLockChange);
    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('pointerlockchange', handlePointerLockChange);
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, [gl, camera, isModalOpen]);

  // Frame Loop (Physics, Proximity, Camera Positioning)
  useFrame((state, delta) => {
    // 1. Handle Smooth Cinematic Fast-Travel Fly-through if triggered from timeline
    if (targetZPosition !== null) {
      const currentZ = playerPos.current.z;
      const diffZ = targetZPosition - currentZ;

      if (Math.abs(diffZ) > 0.3) {
        playerPos.current.z += diffZ * delta * 4.0;
        playerPos.current.x += (0 - playerPos.current.x) * delta * 4.0;
      } else {
        playerPos.current.z = targetZPosition;
        playerPos.current.x = 0;
        onFlyThroughComplete();
      }

      // Smoothly orient camera facing down the corridor
      camera.position.copy(playerPos.current);
      if (cameraMode === 'tps') {
        camera.position.y += 0.8;
        camera.position.z += 2.2;
      }
      return;
    }

    if (isModalOpen) return;

    // 2. Normal WASD Movement & Physics
    const moveSpeed = keys.current.sprint ? 11.0 : 6.0;
    const moveVector = new THREE.Vector3(0, 0, 0);

    if (keys.current.forward) moveVector.z -= 1;
    if (keys.current.backward) moveVector.z += 1;
    if (keys.current.left) moveVector.x -= 1;
    if (keys.current.right) moveVector.x += 1;

    if (moveVector.lengthSq() > 0) {
      moveVector.normalize();
      // Apply yaw rotation to movement
      moveVector.applyEuler(new THREE.Euler(0, euler.current.y, 0));

      velocity.current.x = moveVector.x * moveSpeed;
      velocity.current.z = moveVector.z * moveSpeed;
    } else {
      // Damping
      velocity.current.x *= Math.max(0, 1 - delta * 12);
      velocity.current.z *= Math.max(0, 1 - delta * 12);
    }

    // Apply movement
    playerPos.current.x += velocity.current.x * delta;
    playerPos.current.z += velocity.current.z * delta;

    // Gallery Collision Boundaries
    playerPos.current.x = Math.max(-5.5, Math.min(5.5, playerPos.current.x));
    playerPos.current.z = Math.max(-182, Math.min(8, playerPos.current.z));

    // Head bobbing when walking
    const isWalking = moveVector.lengthSq() > 0;
    const bobOffset = isWalking ? Math.sin(state.clock.elapsedTime * 10) * 0.05 : 0;
    const eyeHeight = cameraMode === 'fps' ? 1.7 + bobOffset : 2.4;

    // Camera Placement based on FPS vs TPS mode
    if (cameraMode === 'fps') {
      camera.position.set(playerPos.current.x, eyeHeight, playerPos.current.z);
    } else {
      // Third-person drone camera following behind
      const forward = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(0, euler.current.y, 0));
      const tpsCamPos = playerPos.current.clone().sub(forward.clone().multiplyScalar(2.6));
      tpsCamPos.y = eyeHeight;
      camera.position.lerp(tpsCamPos, 0.2);
    }

    // 3. Proximity Detection to Exhibits
    let closestExhibit: ExhibitMoment | null = null;
    let minDistance = 3.5; // Interaction radius in units

    for (const ex of EXHIBITS) {
      const dist = playerPos.current.distanceTo(new THREE.Vector3(...ex.position3D));
      if (dist < minDistance) {
        minDistance = dist;
        closestExhibit = ex;
      }
    }

    if (closestExhibit?.id !== currentNearbyRef.current?.id) {
      currentNearbyRef.current = closestExhibit;
      onNearbyExhibitChange(closestExhibit);
      if (closestExhibit) {
        soundEffects.playBombBeep();
      }
    }
  });

  return null;
};
