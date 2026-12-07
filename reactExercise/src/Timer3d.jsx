
import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const TAU = Math.PI * 2;
const AMBER = new THREE.Color('#ffb347');
const IDLE = new THREE.Color('#8a8f98');

function Watch({ time, isRunning }) {
  const root = useRef();
  const secondHand = useRef();
  const minuteHand = useRef();
  const crown = useRef();
  const bezelMat = useRef();
  const handMat = useRef();
  const press = useRef(0);

  // Dip the crown whenever the running state changes
  useEffect(() => {
    press.current = 1;
  }, [isRunning]);

  useFrame((state, delta) => {
    const { damp } = THREE.MathUtils;

    // Intro: scale up from nearly nothing
    root.current.scale.setScalar(damp(root.current.scale.x, 1, 4, delta));

    // Gentle idle float + tilt toward the mouse
    root.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.05;
    root.current.rotation.y = damp(root.current.rotation.y, state.pointer.x * 0.6, 4, delta);
    root.current.rotation.x = damp(root.current.rotation.x, -0.2 - state.pointer.y * 0.35, 4, delta);

    // Hands chase the React state (time) smoothly instead of snapping
    secondHand.current.rotation.z = damp(secondHand.current.rotation.z, -time * (TAU / 60), 10, delta);
    minuteHand.current.rotation.z = damp(minuteHand.current.rotation.z, -time * (TAU / 3600), 6, delta);

    // Accent color: amber when running, grey when stopped
    const target = isRunning ? AMBER : IDLE;
    const k = 1 - Math.exp(-6 * delta);
    bezelMat.current.color.lerp(target, k);
    bezelMat.current.emissive.copy(bezelMat.current.color);
    bezelMat.current.emissiveIntensity = isRunning
      ? 0.35 + 0.2 * Math.sin(state.clock.elapsedTime * 4)
      : 0.05;
    handMat.current.color.lerp(target, k);

    // Crown button press
    press.current = Math.max(0, press.current - delta * 4);
    crown.current.position.y = 1.82 - press.current * 0.1;
  });

  return (
    <group ref={root} scale={0.01}>
      {/* watch body (cylinder turned to face the camera) */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.55, 1.55, 0.3, 64]} />
        <meshStandardMaterial color="#1b1713" metalness={0.3} roughness={0.5} />
      </mesh>

      {/* glowing bezel ring */}
      <mesh position={[0, 0, 0.1]}>
        <torusGeometry args={[1.58, 0.09, 16, 80]} />
        <meshStandardMaterial ref={bezelMat} color="#8a8f98" metalness={0.5} roughness={0.35} />
      </mesh>

      {/* 60 tick marks, longer every 5th */}
      {Array.from({ length: 60 }, (_, i) => {
        const a = (i / 60) * TAU;
        const major = i % 5 === 0;
        return (
          <mesh key={i} position={[Math.sin(a) * 1.35, Math.cos(a) * 1.35, 0.16]} rotation={[0, 0, -a]}>
            <boxGeometry args={[major ? 0.05 : 0.02, major ? 0.2 : 0.1, 0.03]} />
            <meshStandardMaterial color={major ? '#f2ede4' : '#8d877c'} />
          </mesh>
        );
      })}

      {/* minute hand */}
      <group ref={minuteHand} position={[0, 0, 0.21]}>
        <mesh position={[0, 0.3, 0]}>
          <boxGeometry args={[0.07, 0.85, 0.03]} />
          <meshStandardMaterial color="#f2ede4" />
        </mesh>
      </group>

      {/* second hand */}
      <group ref={secondHand} position={[0, 0, 0.25]}>
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[0.025, 1.25, 0.02]} />
          <meshStandardMaterial ref={handMat} color="#8a8f98" />
        </mesh>
      </group>

      {/* center cap */}
      <mesh position={[0, 0, 0.28]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.08, 24]} />
        <meshStandardMaterial color="#f2ede4" />
      </mesh>

      {/* stem + crown button */}
      <mesh position={[0, 1.62, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.2, 16]} />
        <meshStandardMaterial color="#5b544a" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh ref={crown} position={[0, 1.82, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.16, 24]} />
        <meshStandardMaterial color="#d9d2c4" metalness={0.5} roughness={0.35} />
      </mesh>
    </group>
  );
}

export default function Timer3D({ time, isRunning }) {
  return (
    <div className="timer-3d" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 6.2], fov: 40 }} dpr={[1, 2]}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} />
        <pointLight position={[-4, -2, 3]} intensity={30} color="#ffb070" />
        <Watch time={time} isRunning={isRunning} />
      </Canvas>
    </div>
  );
}