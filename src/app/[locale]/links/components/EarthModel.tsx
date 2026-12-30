'use client';

import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { useMediaQuery, useTheme } from '@mui/material';

const MODEL_PATH =
  '/assets/models/environments/natural/earth/3d_low_poly_earth..glb';

function Earth({ shouldRotate }: { shouldRotate: boolean }) {
  const earthRef = useRef<THREE.Group>(null);

  const { scene } = useGLTF(MODEL_PATH);

  useFrame((_, delta) => {
    if (earthRef.current && shouldRotate) {
      earthRef.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <group ref={earthRef}>
      <primitive object={scene} scale={1.5} position={[0, 0, 0]} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);

export default function EarthModel({
  isHovered = false,
}: {
  isHovered?: boolean;
}) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'), { noSsr: true });

  // Mobile : rotation permanente
  // Desktop : rotation uniquement au survol
  const shouldRotate = isDesktop ? isHovered : true;

  return (
    <Canvas
      camera={{
        position: [0, 0, 5],
        fov: 40,
      }}
      gl={{
        alpha: true,
        antialias: true,
      }}
    >
      <ambientLight intensity={6} />

      <directionalLight position={[5, 5, 5]} intensity={3} color="#ffffff" />

      <pointLight position={[-5, 2, 3]} intensity={2} color="#b8ffd0" />

      <pointLight position={[0, -3, -5]} intensity={2} color="#72c889" />

      <Suspense fallback={null}>
        <Earth shouldRotate={shouldRotate} />
      </Suspense>
    </Canvas>
  );
}
