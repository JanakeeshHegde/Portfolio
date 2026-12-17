import { Component, useMemo, useRef, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PointMaterial, Points } from '@react-three/drei';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

const AmbientDust = ({ reducedMotion }: { reducedMotion: boolean }) => {
  const positions = useMemo(() => {
    const count = 650;
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = (i * 2.39996) % (Math.PI * 2);
      const radius = 2.4 + ((i * 73) % 100) / 28;
      const y = (((i * 37) % 100) / 100 - 0.5) * 6.5;
      array[i * 3] = Math.cos(theta) * radius;
      array[i * 3 + 1] = y;
      array[i * 3 + 2] = Math.sin(theta) * radius - 1.5;
    }
    return array;
  }, []);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (reducedMotion || !pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.025;
    pointsRef.current.rotation.x = Math.sin(t * 0.08) * 0.04;
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#668CFF"
        size={0.018}
        sizeAttenuation
        depthWrite={false}
        opacity={0.48}
      />
    </Points>
  );
};

const ArchitecturalWireframe = ({ reducedMotion }: { reducedMotion: boolean }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.06;
    groupRef.current.rotation.z = Math.sin(t * 0.12) * 0.08;
  });

  const innerContent = (
    <group ref={groupRef} position={[1.85, 0.15, -1.2]}>
      <mesh>
        <icosahedronGeometry args={[1.65, 1]} />
        <meshBasicMaterial
          color="#668CFF"
          wireframe
          transparent
          opacity={0.14}
        />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[2.25, 0.006, 12, 96]} />
        <meshBasicMaterial color="#82D8E8" transparent opacity={0.18} />
      </mesh>
    </group>
  );

  if (reducedMotion) {
    return innerContent;
  }

  return (
    <Float speed={1.1} rotationIntensity={0.15} floatIntensity={0.25}>
      {innerContent}
    </Float>
  );
};

export const Scene = () => {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-80"
    >
      <WebGLErrorBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.2], fov: 50 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        >
          <AmbientDust reducedMotion={prefersReducedMotion} />
          <ArchitecturalWireframe reducedMotion={prefersReducedMotion} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
};
