'use client';

import { Environment, OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';

export default function Shop() {
  return (
    <Canvas style={{ position: 'fixed' }}>
      <Environment preset="night" />
      <OrbitControls />
      <mesh position={[-1, 0, 0]}>
        <boxGeometry />
        <meshStandardMaterial color="orange" />
      </mesh>

      <mesh position={[1, 0, 0]} scale={2}>
        <boxGeometry />
        <meshBasicMaterial color="orange" />
      </mesh>
    </Canvas>
  );
}
