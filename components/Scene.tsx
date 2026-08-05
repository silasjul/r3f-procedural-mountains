'use client';

import { Canvas } from '@react-three/fiber';
import { createWebGPURenderer } from '@/lib/webgpu';
import Controls from '@/components/Controls';
import Fog from '@/components/Fog';
import InspectorControls from '@/components/InspectorControls';
import Light from '@/components/Light';
import PostProcessing from '@/components/PostProcessing';
import Sky from '@/components/Sky';
import Terrain from '@/components/Terrain';

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 90, 260], fov: 45, near: 0.1, far: 4000 }}
      gl={(props) => createWebGPURenderer(props)}
    >
      <InspectorControls />
      <Sky />
      <Light />
      <Fog />
      <Terrain />
      <Controls />
      <PostProcessing />
    </Canvas>
  );
}
