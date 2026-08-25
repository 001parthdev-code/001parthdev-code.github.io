import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function SystemCore() {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;

    group.current.rotation.y += delta * 0.08;

    const targetX =
      (state.pointer.y * Math.PI) / 18;

    const targetY =
      (state.pointer.x * Math.PI) / 12;

    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      targetX,
      0.04,
    );

    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      targetY,
      0.025,
    );
  });

  const nodes = useMemo(
    () => [
      [-1.7, 0.8, 0.2],
      [1.5, 1.1, -0.4],
      [1.8, -0.8, 0.5],
      [-1.3, -1.2, -0.5],
      [0, 1.8, -0.7],
      [0.3, -1.8, 0.3],
    ] as [number, number, number][],
    [],
  );

  const center: [number, number, number] = [0, 0, 0];

  return (
    <group ref={group}>
      {/* central intelligence */}
      <Float
        speed={1.4}
        rotationIntensity={0.15}
        floatIntensity={0.2}
      >
        <mesh>
          <icosahedronGeometry args={[0.72, 2]} />

          <meshStandardMaterial
            color="#b7ff3c"
            wireframe
            transparent
            opacity={0.8}
          />
        </mesh>

        <mesh scale={0.82}>
          <icosahedronGeometry args={[0.72, 1]} />

          <meshBasicMaterial
            color="#b7ff3c"
            transparent
            opacity={0.035}
          />
        </mesh>
      </Float>

      {/* surrounding system nodes */}
      {nodes.map((position, index) => (
        <group key={index}>
          <mesh position={position}>
            <sphereGeometry args={[0.055, 16, 16]} />

            <meshBasicMaterial
              color={
                index % 3 === 0
                  ? "#6ba7ff"
                  : "#b7ff3c"
              }
            />
          </mesh>

          <Line
            points={[center, position]}
            color={
              index % 3 === 0
                ? "#6ba7ff"
                : "#b7ff3c"
            }
            transparent
            opacity={0.18}
            lineWidth={0.6}
          />
        </group>
      ))}

      {/* outer architecture */}
      <mesh rotation={[0.8, 0.4, 0.2]}>
        <torusGeometry args={[2.25, 0.004, 8, 100]} />

        <meshBasicMaterial
          color="#505761"
          transparent
          opacity={0.35}
        />
      </mesh>

      <mesh rotation={[1.4, 0.2, 1]}>
        <torusGeometry args={[1.65, 0.003, 8, 100]} />

        <meshBasicMaterial
          color="#505761"
          transparent
          opacity={0.22}
        />
      </mesh>
    </group>
  );
}

const HeroSystem = () => {
  return (
    <div className="hero-system">
      <Canvas
        camera={{
          position: [0, 0, 6],
          fov: 45,
        }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
      >
        <ambientLight intensity={0.35} />

        <pointLight
          position={[3, 3, 4]}
          intensity={6}
          color="#b7ff3c"
        />

        <pointLight
          position={[-4, -2, 2]}
          intensity={4}
          color="#6ba7ff"
        />

        <SystemCore />
      </Canvas>
    </div>
  );
};

export default HeroSystem;