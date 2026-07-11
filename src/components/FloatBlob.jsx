import { Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';

export default function FloatBlob({ color = '#F5A623', size = 1.4, distort = 0.45, height = 360 }) {
  return (
    <div style={{ width: '100%', height, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 40 }} dpr={[1, 1.25]} gl={{ powerPreference: 'high-performance' }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[4, 4, 5]} intensity={2.2} color="#F5A623" />
        <pointLight position={[-4, -3, 2]} intensity={0.8} color="#2ECC8A" />
        <Float speed={1.6} rotationIntensity={0.8} floatIntensity={1.4}>
          <mesh>
            <icosahedronGeometry args={[size, 5]} />
            <MeshDistortMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.35}
              roughness={0.15}
              metalness={0.35}
              distort={distort}
              speed={2.2}
            />
          </mesh>
        </Float>
        <Float speed={2.4} rotationIntensity={1.4} floatIntensity={2}>
          <mesh position={[2.4, 1, -1]}>
            <torusGeometry args={[0.5, 0.14, 24, 64]} />
            <meshStandardMaterial color="#2ECC8A" emissive="#2ECC8A" emissiveIntensity={0.4} roughness={0.2} metalness={0.5} />
          </mesh>
        </Float>
        <Float speed={2} rotationIntensity={1.2} floatIntensity={1.6}>
          <mesh position={[-2.6, -0.8, -0.5]}>
            <octahedronGeometry args={[0.4, 0]} />
            <meshStandardMaterial color="#F5A623" emissive="#F5A623" emissiveIntensity={0.5} roughness={0.25} metalness={0.4} />
          </mesh>
        </Float>
      </Canvas>
    </div>
  );
}
