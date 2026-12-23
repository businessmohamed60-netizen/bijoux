import { ContactShadows, Environment, OrbitControls } from '@react-three/drei';
import { Canvas, useThree } from '@react-three/fiber';
import { Suspense, useEffect } from 'react';
import * as THREE from 'three';
import type { RingDesign } from './geometry/buildDesign';
import { RingPreview } from './rendering/three/RingPreview';

export type View = 'three-quarter' | 'front' | 'top' | 'side';

const CAMERAS: Record<View, [number, number, number]> = {
  'three-quarter': [2.6, 2.2, 4.7],
  front: [0, 0, 5.8],
  top: [0, 5.79, 0.35],
  side: [5.8, 0, 0],
};

function Camera({ view, tick }: { view: View; tick: number }) {
  const camera = useThree((s) => s.camera);
  const controls = useThree((s) => s.controls) as unknown as { update: () => void } | null;
  useEffect(() => {
    camera.position.set(...CAMERAS[view]);
    camera.lookAt(0, 0, 0);
    controls?.update();
  }, [view, tick, camera, controls]);
  return null;
}

export default function Scene({ design, view, tick }: { design: RingDesign; view: View; tick: number }) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: CAMERAS[view], fov: 32 }}
      gl={{ antialias: true, preserveDrawingBuffer: true, toneMapping: THREE.AgXToneMapping }}
    >
      <color attach="background" args={['#0d3524']} />
      <ambientLight intensity={0.04} />
      <directionalLight position={[3.5, 5.5, 4.5]} intensity={1.35} castShadow shadow-mapSize={2048} />
      <Suspense fallback={null}>
        <Environment files="/hdri/studio_small_09_1k.hdr" environmentIntensity={0.9} environmentRotation={[0, 0.35, 0]} />
        <RingPreview design={design} />
      </Suspense>
      <ContactShadows position={[0, -1.55, 0]} opacity={0.45} scale={5} blur={3.2} far={4} color="#020a06" />
      <OrbitControls makeDefault enablePan={false} minDistance={4.3} maxDistance={7.5} enableDamping dampingFactor={0.08} />
      <Camera view={view} tick={tick} />
    </Canvas>
  );
}
