import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

const isMobile = typeof window !== 'undefined' && (window.innerWidth < 768 || /Android|iPhone|iPad/i.test(navigator.userAgent));
const COUNT = isMobile ? 3500 : 8000;

/* ---------- shape generators ---------- */
function chaosCloud(i, out) {
  // scattered, unreadable data — random cloud
  const r = 6 + Math.random() * 9;
  const t = Math.random() * Math.PI * 2;
  const p = Math.acos(2 * Math.random() - 1);
  out[0] = r * Math.sin(p) * Math.cos(t);
  out[1] = (r * Math.sin(p) * Math.sin(t)) * 0.6;
  out[2] = r * Math.cos(p) - 4;
}
function orb(i, out) {
  // the lumen — a dense sphere of light
  const r = 2.6 + Math.pow(Math.random(), 3) * 0.5;
  const t = Math.random() * Math.PI * 2;
  const p = Math.acos(2 * Math.random() - 1);
  out[0] = r * Math.sin(p) * Math.cos(t);
  out[1] = r * Math.sin(p) * Math.sin(t);
  out[2] = r * Math.cos(p);
}
function torusKnot(i, out) {
  // the connected stack — everything woven together
  const u = Math.random() * Math.PI * 2;
  const pq = [2, 3];
  const R = 2.4, tube = 0.55 + Math.random() * 0.25;
  const cu = Math.cos(pq[1] * u) * 0.5 + 1.5;
  const x = cu * Math.cos(pq[0] * u);
  const y = cu * Math.sin(pq[0] * u);
  const z = Math.sin(pq[1] * u) * 0.9;
  const a = Math.random() * Math.PI * 2;
  out[0] = x * 1.4 + Math.cos(a) * tube * 0.35;
  out[1] = y * 1.4 + Math.sin(a) * tube * 0.35;
  out[2] = z * 1.6;
}
function waveGrid(i, out) {
  // clarity — a calm readable plane of data
  const side = Math.ceil(Math.sqrt(COUNT));
  const gx = (i % side) / side - 0.5;
  const gz = Math.floor(i / side) / side - 0.5;
  out[0] = gx * 14;
  out[1] = Math.sin(gx * 9) * Math.cos(gz * 9) * 0.7 - 1.2;
  out[2] = gz * 9;
}

function buildBuffer(gen) {
  const arr = new Float32Array(COUNT * 3);
  const tmp = [0, 0, 0];
  for (let i = 0; i < COUNT; i++) {
    gen(i, tmp);
    arr[i * 3] = tmp[0];
    arr[i * 3 + 1] = tmp[1];
    arr[i * 3 + 2] = tmp[2];
  }
  return arr;
}

/* ---------- shaders ---------- */
const vertexShader = /* glsl */ `
  attribute vec3 posA;
  attribute vec3 posB;
  attribute vec3 posC;
  attribute vec3 posD;
  attribute float aRand;
  uniform float uScroll;   // 0..3
  uniform float uTime;
  varying float vGlow;
  varying float vRand;

  vec3 pick(float s) {
    float s1 = clamp(s, 0.0, 1.0);
    float s2 = clamp(s - 1.0, 0.0, 1.0);
    float s3 = clamp(s - 2.0, 0.0, 1.0);
    // smooth each segment
    s1 = s1 * s1 * (3.0 - 2.0 * s1);
    s2 = s2 * s2 * (3.0 - 2.0 * s2);
    s3 = s3 * s3 * (3.0 - 2.0 * s3);
    vec3 p = mix(posA, posB, s1);
    p = mix(p, posC, s2);
    p = mix(p, posD, s3);
    return p;
  }

  void main() {
    vRand = aRand;
    vec3 p = pick(uScroll);

    // ambient breathing / drift
    float n = sin(uTime * 0.6 + aRand * 40.0);
    p += vec3(
      sin(uTime * 0.35 + aRand * 17.0),
      cos(uTime * 0.3 + aRand * 23.0),
      sin(uTime * 0.4 + aRand * 31.0)
    ) * 0.06;

    // during transitions, particles fly with per-particle lag
    float seg = fract(clamp(uScroll, 0.0, 2.999));
    float burst = sin(seg * 3.14159);
    p += normalize(p + 0.001) * burst * aRand * 0.9;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float dist = -mv.z;
    gl_PointSize = (2.2 + aRand * 1.8 + n * 0.4) * (22.0 / dist);
    vGlow = 0.55 + 0.45 * n;
  }
`;

const fragmentShader = /* glsl */ `
  varying float vGlow;
  varying float vRand;
  uniform float uScroll;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.05, d);

    // saffron core, warm white hot centers, hints of green on some particles
    vec3 amber = vec3(0.961, 0.651, 0.137);   // #F5A623
    vec3 hot   = vec3(1.0, 0.85, 0.55);
    vec3 mint  = vec3(0.18, 0.8, 0.54);       // #2ECC8A
    vec3 col = mix(amber, hot, smoothstep(0.3, 0.0, d));
    col = mix(col, mint, step(0.94, vRand) * 0.8);

    gl_FragColor = vec4(col * (0.8 + vGlow), alpha * (0.55 + vGlow * 0.45));
  }
`;

function Particles({ scrollRef }) {
  const matRef = useRef();
  const ptsRef = useRef();

  const geometry = useMemo(() => {
    const posA = buildBuffer(chaosCloud);
    const posB = buildBuffer(orb);
    const posC = buildBuffer(torusKnot);
    const posD = buildBuffer(waveGrid);
    const rand = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) rand[i] = Math.random();

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(posA.slice(), 3));
    geo.setAttribute('posA', new THREE.BufferAttribute(posA, 3));
    geo.setAttribute('posB', new THREE.BufferAttribute(posB, 3));
    geo.setAttribute('posC', new THREE.BufferAttribute(posC, 3));
    geo.setAttribute('posD', new THREE.BufferAttribute(posD, 3));
    geo.setAttribute('aRand', new THREE.BufferAttribute(rand, 1));
    return geo;
  }, []);

  useFrame((state) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      // ease towards target scroll for silky feel
      const cur = matRef.current.uniforms.uScroll.value;
      const target = scrollRef.current;
      matRef.current.uniforms.uScroll.value = cur + (target - cur) * 0.07;
    }
    if (ptsRef.current) {
      ptsRef.current.rotation.y = state.clock.elapsedTime * 0.04;
    }
  });

  return (
    <points ref={ptsRef} geometry={geometry}>
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{ uScroll: { value: 0 }, uTime: { value: 0 } }}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function CameraRig() {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useFrame(() => {
    camera.position.x += (mouse.current.x * 1.1 - camera.position.x) * 0.04;
    camera.position.y += (-mouse.current.y * 0.7 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Scene3D({ scrollRef }) {
  const reduced = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
      <Canvas
        camera={{ position: [0, 0, 11], fov: 45 }}
        dpr={[1, 1.25]}
        gl={{ antialias: false, powerPreference: 'high-performance', stencil: false }}
      >
        <color attach="background" args={['#0F1117']} />
        <Particles scrollRef={scrollRef} />
        {!reduced && <CameraRig />}
        {!isMobile && (
          <EffectComposer disableNormalPass multisampling={0}>
            <Bloom intensity={0.9} luminanceThreshold={0.2} luminanceSmoothing={0.9} mipmapBlur />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
