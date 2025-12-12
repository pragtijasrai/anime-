import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import { useTheme } from '../contexts/ThemeContext';
import * as random from 'maath/random/dist/maath-random.esm';

function Particles({ count = 5000 }) {
  const ref = useRef();
  const { theme } = useTheme();
  
  const [sphere] = useMemo(() => [
    random.inSphere(new Float32Array(count * 3), { radius: 1.5 })
  ], [count]);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color={theme.particles}
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

const ParticleBackground = () => {
  return (
    <div className="particle-background">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Particles />
      </Canvas>
    </div>
  );
};

export default ParticleBackground;