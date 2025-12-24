import { Canvas } from "@react-three/fiber";

export default function MotionScene() {
  return (
    <Canvas camera={{ position: [0, 2, 6] }}>
      <ambientLight intensity={0.6} />
      <mesh>
        <boxGeometry args={[2, 0.5, 1]} />
        <meshStandardMaterial color="red" />
      </mesh>
    </Canvas>
  );
}
