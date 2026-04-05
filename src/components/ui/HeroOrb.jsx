import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

const OrbScene = () => {
  const outerRef  = useRef();
  const innerRef  = useRef();
  const ring1Ref  = useRef();
  const ring2Ref  = useRef();
  const ring3Ref  = useRef();

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (outerRef.current) {
      outerRef.current.rotation.x = t * 0.10;
      outerRef.current.rotation.y = t * 0.16;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = -t * 0.07;
      innerRef.current.rotation.y =  t * 0.11;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.22;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = t * 0.17;
      ring2Ref.current.rotation.z = t * 0.13;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = t * 0.20;
      ring3Ref.current.rotation.z = -t * 0.09;
    }
  });

  return (
    <group>
      {/* Outer icosahedron wireframe */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial color="#00a3ff" wireframe transparent opacity={0.22} />
      </mesh>

      {/* Inner sphere wireframe */}
      <mesh ref={innerRef}>
        <sphereGeometry args={[0.85, 10, 10]} />
        <meshBasicMaterial color="#00a3ff" wireframe transparent opacity={0.09} />
      </mesh>

      {/* Orbiting ring 1 — tilted 60° */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.05, 0.006, 4, 120]} />
        <meshBasicMaterial color="#00a3ff" transparent opacity={0.38} />
      </mesh>

      {/* Orbiting ring 2 — tilted diagonally */}
      <mesh ref={ring2Ref} rotation={[0.3, Math.PI / 5, Math.PI / 4]}>
        <torusGeometry args={[2.35, 0.004, 4, 120]} />
        <meshBasicMaterial color="#00a3ff" transparent opacity={0.20} />
      </mesh>

      {/* Orbiting ring 3 — almost flat */}
      <mesh ref={ring3Ref} rotation={[Math.PI / 8, Math.PI / 6, 0]}>
        <torusGeometry args={[1.75, 0.003, 4, 120]} />
        <meshBasicMaterial color="#00a3ff" transparent opacity={0.15} />
      </mesh>
    </group>
  );
};

const HeroOrb = () => (
  <div className="orb-wrap" aria-hidden="true">
    <Canvas
      dpr={[1, 1.5]}
      camera={{ fov: 44, position: [0, 0, 6] }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <OrbScene />
    </Canvas>

    {/* CSS radial glow behind the orb */}
    <div className="orb-glow" />

    <style>{`
      .orb-wrap {
        position: absolute;
        inset: 0;
        z-index: 1;
        pointer-events: none;
        opacity: 0.85;
      }
      .orb-glow {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 560px;
        height: 560px;
        background: radial-gradient(
          circle,
          rgba(0, 163, 255, 0.09) 0%,
          rgba(0, 163, 255, 0.03) 40%,
          transparent 70%
        );
        border-radius: 50%;
        pointer-events: none;
      }

      @media (max-width: 768px) {
        .orb-wrap { opacity: 0.65; }
        .orb-glow { width: 360px; height: 360px; }
      }
      @media (max-width: 480px) {
        .orb-wrap { opacity: 0.50; }
        .orb-glow { width: 280px; height: 280px; }
      }
    `}</style>
  </div>
);

export default HeroOrb;
