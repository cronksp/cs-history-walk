import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { MAJOR_EXHIBITS } from '../../data/majors';
import { MajorTournamentExhibit } from '../../types';
import { soundEffects } from '../hud/SoundEffects';

interface CharacterControllerProps {
  isModalOpen: boolean;
  cameraMode: 'fps' | 'tps';
  onNearbyExhibitChange: (exhibit: MajorTournamentExhibit | null) => void;
  onOpenExhibit: (exhibit: MajorTournamentExhibit) => void;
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
  const playerPos = useRef(new THREE.Vector3(0, 1.8, 4));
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
  const isDragging = useRef(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });
  const currentNearbyRef = useRef<MajorTournamentExhibit | null>(null);

  // Release Pointer Lock immediately when modal opens so mouse is always free
  useEffect(() => {
    if (isModalOpen && document.pointerLockElement) {
      document.exitPointerLock();
      isPointerLocked.current = false;
      isDragging.current = false;
    }
  }, [isModalOpen]);

  // Setup Keyboard Listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isModalOpen) return;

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
            if (document.pointerLockElement) {
              document.exitPointerLock();
            }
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

  // Setup Pointer Lock and Mouse Drag fallback
  useEffect(() => {
    const domElement = gl.domElement;

    const handlePointerLockChange = () => {
      isPointerLocked.current = document.pointerLockElement === domElement;
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (isModalOpen) return;
      isDragging.current = true;
      previousMousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (isModalOpen) return;

      let movementX = 0;
      let movementY = 0;

      if (isPointerLocked.current) {
        movementX = event.movementX || 0;
        movementY = event.movementY || 0;
      } else if (isDragging.current) {
        movementX = event.clientX - previousMousePosition.current.x;
        movementY = event.clientY - previousMousePosition.current.y;
        previousMousePosition.current = { x: event.clientX, y: event.clientY };
      } else {
        return;
      }

      euler.current.y -= movementX * 0.0025;
      euler.current.x -= movementY * 0.0025;
      euler.current.x = Math.max(-Math.PI / 2.3, Math.min(Math.PI / 2.3, euler.current.x));

      camera.quaternion.setFromEuler(euler.current);
    };

    document.addEventListener('pointerlockchange', handlePointerLockChange);
    domElement.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('pointerlockchange', handlePointerLockChange);
      domElement.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [gl, camera, isModalOpen]);

  // Frame Loop (Movement, Proximity, Camera Updates)
  useFrame((state, delta) => {
    // 1. Handle Smooth Cinematic Fast-Travel Fly-through
    if (targetZPosition !== null) {
      const currentZ = playerPos.current.z;
      const diffZ = targetZPosition - currentZ;

      if (Math.abs(diffZ) > 0.3) {
        playerPos.current.z += diffZ * delta * 4.5;
        playerPos.current.x += (0 - playerPos.current.x) * delta * 4.5;
      } else {
        playerPos.current.z = targetZPosition;
        playerPos.current.x = 0;
        onFlyThroughComplete();
      }

      camera.position.copy(playerPos.current);
      if (cameraMode === 'tps') {
        camera.position.y += 0.8;
        camera.position.z += 2.2;
      }
      return;
    }

    if (isModalOpen) return;

    // 2. Normal Movement & Physics
    const moveSpeed = keys.current.sprint ? 14.0 : 7.5;
    const moveVector = new THREE.Vector3(0, 0, 0);

    if (keys.current.forward) moveVector.z -= 1;
    if (keys.current.backward) moveVector.z += 1;
    if (keys.current.left) moveVector.x -= 1;
    if (keys.current.right) moveVector.x += 1;

    if (moveVector.lengthSq() > 0) {
      moveVector.normalize();
      moveVector.applyEuler(new THREE.Euler(0, euler.current.y, 0));

      velocity.current.x = moveVector.x * moveSpeed;
      velocity.current.z = moveVector.z * moveSpeed;
    } else {
      velocity.current.x *= Math.max(0, 1 - delta * 12);
      velocity.current.z *= Math.max(0, 1 - delta * 12);
    }

    playerPos.current.x += velocity.current.x * delta;
    playerPos.current.z += velocity.current.z * delta;

    // Gallery Collision Boundaries
    playerPos.current.x = Math.max(-5.5, Math.min(5.5, playerPos.current.x));
    playerPos.current.z = Math.max(-200, Math.min(8, playerPos.current.z));

    const isWalking = moveVector.lengthSq() > 0;
    const bobOffset = isWalking ? Math.sin(state.clock.elapsedTime * 10) * 0.04 : 0;
    const eyeHeight = cameraMode === 'fps' ? 1.8 + bobOffset : 2.5;

    // Camera Placement
    if (cameraMode === 'fps') {
      camera.position.set(playerPos.current.x, eyeHeight, playerPos.current.z);
    } else {
      const forward = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(0, euler.current.y, 0));
      const tpsCamPos = playerPos.current.clone().sub(forward.clone().multiplyScalar(3.0));
      tpsCamPos.y = eyeHeight;
      camera.position.lerp(tpsCamPos, 0.25);
    }

    // 3. Proximity Detection to Exhibits
    let closestExhibit: MajorTournamentExhibit | null = null;
    let minDistance = 4.0;

    for (const ex of MAJOR_EXHIBITS) {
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
