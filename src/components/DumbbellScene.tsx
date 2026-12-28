"use client";

import { ContactShadows, Environment, Lightformer, useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

/**
 * Flip this to true if you place a custom GLB at /public/models/dumbbell.glb.
 * Kept false by default so the browser never makes a failing 404 request.
 */
const USE_EXTERNAL_GLB = false;
const EXTERNAL_GLB_PATH = "/models/dumbbell.glb";

interface DumbbellPose {
  x: number;
  y: number;
  z: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
}

function createKnurlingTextures(): {
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 512;
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d");

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext("2d");

  if (bCtx && rCtx) {
    bCtx.fillStyle = "#505050";
    bCtx.fillRect(0, 0, size, size);

    rCtx.fillStyle = "#929292";
    rCtx.fillRect(0, 0, size, size);

    const step = 8;
    bCtx.strokeStyle = "#dcdcdc";
    bCtx.lineWidth = 2.1;
    rCtx.strokeStyle = "#555555";
    rCtx.lineWidth = 2.0;

    for (let i = -size; i < size * 2; i += step) {
      bCtx.beginPath();
      bCtx.moveTo(i, 0);
      bCtx.lineTo(i + size, size);
      bCtx.stroke();

      bCtx.beginPath();
      bCtx.moveTo(i + size, 0);
      bCtx.lineTo(i, size);
      bCtx.stroke();

      rCtx.beginPath();
      rCtx.moveTo(i, 0);
      rCtx.lineTo(i + size, size);
      rCtx.stroke();

      rCtx.beginPath();
      rCtx.moveTo(i + size, 0);
      rCtx.lineTo(i, size);
      rCtx.stroke();
    }
  }

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(3, 1.5);
  bumpMap.anisotropy = 4;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(3, 1.5);
  roughnessMap.anisotropy = 4;

  return { bumpMap, roughnessMap };
}

function createHexGeometry(radius: number, depth: number, bevel: number) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3 + Math.PI / 6;
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(px, py);
    else shape.lineTo(px, py);
  }
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: bevel,
    bevelThickness: bevel,
  });
  geometry.center();
  geometry.rotateY(Math.PI / 2);
  geometry.computeVertexNormals();
  return geometry;
}

function ExternalDumbbellModel() {
  const { scene } = useGLTF(EXTERNAL_GLB_PATH);
  return <primitive object={scene} />;
}

function ProceduralHexDumbbell() {
  const resources = useMemo(() => {
    const outerHex = createHexGeometry(0.62, 0.48, 0.06);
    const innerHex = createHexGeometry(0.51, 0.24, 0.045);
    const endCapHex = createHexGeometry(0.46, 0.04, 0.025);
    const { bumpMap, roughnessMap } = createKnurlingTextures();

    return {
      outerHex,
      innerHex,
      endCapHex,
      bumpMap,
      roughnessMap,
    };
  }, []);

  useEffect(() => {
    return () => {
      resources.outerHex.dispose();
      resources.innerHex.dispose();
      resources.endCapHex.dispose();
      resources.bumpMap.dispose();
      resources.roughnessMap.dispose();
    };
  }, [resources]);

  const rubberMatProps = {
    color: "#1b1918",
    roughness: 0.84,
    metalness: 0.08,
  };

  const rubberCapProps = {
    color: "#121110",
    roughness: 0.92,
    metalness: 0.04,
  };

  return (
    <group>
      {/* Knurled steel center grip */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.135, 0.135, 1.56, 36]} />
        <meshStandardMaterial
          color="#c0bbb2"
          metalness={0.88}
          roughness={0.42}
          bumpMap={resources.bumpMap}
          bumpScale={0.018}
          roughnessMap={resources.roughnessMap}
        />
      </mesh>

      {/* Smooth steel shoulders */}
      {[-0.96, 0.96].map((x) => (
        <mesh
          key={`shoulder-${x}`}
          position={[x, 0, 0]}
          rotation={[0, 0, Math.PI / 2]}
          castShadow
        >
          <cylinderGeometry args={[0.155, 0.155, 0.36, 32]} />
          <meshStandardMaterial color="#b4aea4" metalness={0.92} roughness={0.28} />
        </mesh>
      ))}

      {/* Subtle rust-orange machined collar rings */}
      {[-1.08, 1.08].map((x) => (
        <mesh
          key={`ring-${x}`}
          position={[x, 0, 0]}
          rotation={[0, 0, Math.PI / 2]}
        >
          <cylinderGeometry args={[0.195, 0.195, 0.055, 32]} />
          <meshStandardMaterial color="#c8481c" metalness={0.35} roughness={0.55} />
        </mesh>
      ))}

      {/* Left & Right chamfered hex rubber heads */}
      {[-1, 1].map((side) => (
        <group key={`head-${side}`} position={[side * 1.48, 0, 0]}>
          {/* Main hex weight block */}
          <mesh
            geometry={resources.outerHex}
            position={[side * 0.08, 0, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial {...rubberMatProps} />
          </mesh>

          {/* Stepped inner collar */}
          <mesh
            geometry={resources.innerHex}
            position={[side * -0.2, 0, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial {...rubberMatProps} />
          </mesh>

          {/* Outer matte cap face */}
          <mesh
            geometry={resources.endCapHex}
            position={[side * 0.36, 0, 0]}
            receiveShadow
          >
            <meshStandardMaterial {...rubberCapProps} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function DumbbellRig({ isMobile }: { isMobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const { size } = useThree();

  // Keep subtle alive breath only when near hero; scroll drives primary transforms
  const idleRef = useRef({ yOffset: 0 });
  const poseRef = useRef<DumbbellPose>(
    isMobile
      ? {
          x: 1.05,
          y: 1.48,
          z: 0,
          rotX: 0.28,
          rotY: -0.42,
          rotZ: -0.22,
          scale: 0.28,
        }
      : {
          x: 2.38,
          y: 1.08,
          z: 0,
          rotX: 0.3,
          rotY: -0.45,
          rotZ: -0.24,
          scale: 0.48,
        }
  );

  useFrame((state) => {
    const g = groupRef.current;
    if (!g) return;
    const p = poseRef.current;
    const t = state.clock.elapsedTime;
    idleRef.current.yOffset = Math.sin(t * 1.1) * 0.025;
    g.position.set(p.x, p.y + idleRef.current.yOffset, p.z);
    g.rotation.set(p.rotX, p.rotY, p.rotZ);
    g.scale.setScalar(p.scale);
  });

  useEffect(() => {
    const heroEl = document.getElementById("hero");
    const goalsEl = document.getElementById("goals");
    const plansEl = document.getElementById("plans");
    const contactEl = document.getElementById("contact");

    if (!heroEl || !goalsEl || !plansEl || !contactEl) return;

    const p = poseRef.current;

    const ctx = gsap.context(() => {
      // Hero: small in the upper-right empty white space
      const heroPose: DumbbellPose = isMobile
        ? {
            x: 1.05,
            y: 1.48,
            z: 0,
            rotX: 0.28,
            rotY: -0.42,
            rotZ: -0.22,
            scale: 0.28,
          }
        : {
            x: 2.38,
            y: 1.08,
            z: 0,
            rotX: 0.3,
            rotY: -0.45,
            rotZ: -0.24,
            scale: 0.48,
          };

      // Goals: grows larger, turns horizontal, moves left
      const goalsPose: DumbbellPose = isMobile
        ? {
            x: -0.72,
            y: 1.1,
            z: -0.2,
            rotX: 0.18,
            rotY: 0.14,
            rotZ: 0.0,
            scale: 0.48,
          }
        : {
            x: -2.2,
            y: 0.05,
            z: 0,
            rotX: 0.16,
            rotY: 0.12,
            rotZ: 0.0,
            scale: 0.9,
          };

      const plansPose: DumbbellPose = isMobile
        ? {
            x: 0.95,
            y: 1.25,
            z: -0.8,
            rotX: 0.42,
            rotY: -0.88,
            rotZ: 0.28,
            scale: 0.38,
          }
        : {
            x: 2.7,
            y: 0.52,
            z: -0.35,
            rotX: 0.42,
            rotY: -0.92,
            rotZ: 0.3,
            scale: 0.58,
          };

      const floorPose: DumbbellPose = isMobile
        ? {
            x: 0.0,
            y: -1.16,
            z: 0,
            rotX: 0.0,
            rotY: -0.18,
            rotZ: 0.0,
            scale: 0.52,
          }
        : {
            x: 0.0,
            y: -1.04,
            z: 0,
            rotX: 0.0,
            rotY: -0.2,
            rotZ: 0.0,
            scale: 0.86,
          };

      gsap.set(p, heroPose);

      const tl = gsap.timeline({
        defaults: { ease: "power1.inOut", duration: 1 },
        scrollTrigger: {
          trigger: "#home-scroll-root",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.85,
          invalidateOnRefresh: true,
        },
      });

      // Hero -> Goals (turns horizontal and moves left)
      tl.to(p, { ...goalsPose }, 0.08);
      // Goals -> Plans (shrinks and moves aside so text stays readable)
      tl.to(p, { ...plansPose }, 0.48);
      // Plans -> Contact / Final section (comes to rest on the floor with shadow)
      tl.to(p, { ...floorPose }, 0.82);
    });

    ScrollTrigger.refresh();
    return () => {
      ctx.revert();
    };
  }, [isMobile, size.width]);

  return (
    <group ref={groupRef}>
      <Suspense fallback={null}>
        {USE_EXTERNAL_GLB ? (
          <ExternalDumbbellModel />
        ) : (
          <ProceduralHexDumbbell />
        )}
      </Suspense>
    </group>
  );
}

export default function DumbbellScene({ isMobile }: { isMobile: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-screen w-screen"
    >
      <Canvas
        shadows
        dpr={isMobile ? [1, 1.25] : [1, 1.85]}
        camera={{ position: [0, 0.25, 5.8], fov: isMobile ? 44 : 38 }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <ambientLight intensity={0.42} color="#ede8df" />
        <hemisphereLight args={["#f3eee4", "#1b1917", 0.55]} />

        {/* Key soft studio light */}
        <directionalLight
          position={[4.5, 6.2, 4.5]}
          intensity={1.65}
          color="#fff4e3"
          castShadow={!isMobile}
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />

        {/* Subtle warm rust-tinted rim light for edge separation */}
        <directionalLight
          position={[-5.2, 2.4, -3.5]}
          intensity={0.7}
          color="#e59c7f"
        />

        <Environment resolution={128} frames={1}>
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#f5efe4"
            position={[0, 5, 3]}
            rotation={[Math.PI / 2.5, 0, 0]}
            scale={[10, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={0.9}
            color="#d8d0c4"
            position={[-5, 2, 0]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[6, 3, 1]}
          />
          <Lightformer
            form="rect"
            intensity={0.75}
            color="#c8481c"
            position={[5, 0.5, -3]}
            rotation={[0, -Math.PI / 1.6, 0]}
            scale={[4, 3, 1]}
          />
        </Environment>

        <DumbbellRig isMobile={isMobile} />

        <ContactShadows
          position={[0, -1.62, 0]}
          opacity={0.55}
          scale={isMobile ? 6.5 : 9.5}
          blur={isMobile ? 2.6 : 2.3}
          far={4.2}
          resolution={isMobile ? 256 : 512}
          color="#090807"
        />
      </Canvas>
    </div>
  );
}
