"use client";

import { Environment, Lightformer, useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/**
 * Flip this to true if you place a custom GLB at /public/models/dumbbell.glb.
 * Kept false by default so the browser never makes a failing 404 request.
 */
const USE_EXTERNAL_GLB = false;
const EXTERNAL_GLB_PATH = "/models/dumbbell.glb";

// Approximate total local X-span of the procedural hex dumbbell (used for exact viewport sizing).
const DUMBBELL_LOCAL_WIDTH = 3.77;

// Two full vertical-axis rotations (720deg) from top to bottom of the page.
const FULL_SCROLL_ROTATION = Math.PI * 4;

// Watermark opacity: ~35% in the hero, gently boosted below the hero so it stays faintly visible
// through the 85%-opaque #EDE8DF sections.
const HERO_OPACITY = 0.35;
const SCROLLED_OPACITY = 0.68;

function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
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

    rCtx.fillStyle = "#969696";
    rCtx.fillRect(0, 0, size, size);

    const step = 8;
    bCtx.strokeStyle = "#dcdcdc";
    bCtx.lineWidth = 2.1;
    rCtx.strokeStyle = "#4d4d4d";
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

  // Dark steel heads tuned to pick up the rust-orange edge light cleanly on light backgrounds
  const outerSteelProps = {
    color: "#22201e",
    metalness: 0.72,
    roughness: 0.38,
  };

  const innerSteelProps = {
    color: "#2c2926",
    metalness: 0.78,
    roughness: 0.34,
  };

  const endCapProps = {
    color: "#191715",
    metalness: 0.62,
    roughness: 0.44,
  };

  return (
    <group>
      {/* Knurled dark steel center grip */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.135, 0.135, 1.56, 36]} />
        <meshStandardMaterial
          color="#3a3633"
          metalness={0.88}
          roughness={0.36}
          bumpMap={resources.bumpMap}
          bumpScale={0.02}
          roughnessMap={resources.roughnessMap}
        />
      </mesh>

      {/* Dark machined steel shoulders */}
      {[-0.96, 0.96].map((x) => (
        <mesh
          key={`shoulder-${x}`}
          position={[x, 0, 0]}
          rotation={[0, 0, Math.PI / 2]}
        >
          <cylinderGeometry args={[0.155, 0.155, 0.36, 32]} />
          <meshStandardMaterial
            color="#312e2b"
            metalness={0.92}
            roughness={0.28}
          />
        </mesh>
      ))}

      {/* Rust-orange machined collar rings */}
      {[-1.08, 1.08].map((x) => (
        <mesh
          key={`ring-${x}`}
          position={[x, 0, 0]}
          rotation={[0, 0, Math.PI / 2]}
        >
          <cylinderGeometry args={[0.198, 0.198, 0.06, 32]} />
          <meshStandardMaterial
            color="#c8481c"
            emissive="#c8481c"
            emissiveIntensity={0.25}
            metalness={0.45}
            roughness={0.4}
          />
        </mesh>
      ))}

      {/* Left & Right chamfered dark steel hex heads */}
      {[-1, 1].map((side) => (
        <group key={`head-${side}`} position={[side * 1.48, 0, 0]}>
          <mesh geometry={resources.outerHex} position={[side * 0.08, 0, 0]}>
            <meshStandardMaterial {...outerSteelProps} />
          </mesh>

          <mesh geometry={resources.innerHex} position={[side * -0.2, 0, 0]}>
            <meshStandardMaterial {...innerSteelProps} />
          </mesh>

          <mesh geometry={resources.endCapHex} position={[side * 0.36, 0, 0]}>
            <meshStandardMaterial {...endCapProps} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

interface DumbbellRigProps {
  isMobile: boolean;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

function DumbbellRig({ isMobile, containerRef }: DumbbellRigProps) {
  const spinRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const targetOpacityRef = useRef(HERO_OPACITY);
  const currentOpacityRef = useRef(HERO_OPACITY);

  // Constant size tied solely to viewport width: ~70% desktop, ~90% mobile.
  // Never changes on scroll.
  const targetWidthRatio = isMobile ? 0.9 : 0.7;
  const fixedScale = (viewport.width * targetWidthRatio) / DUMBBELL_LOCAL_WIDTH;

  useEffect(() => {
    const updateScrollTarget = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const docHeight = document.documentElement.scrollHeight;
      const viewHeight = window.innerHeight;
      const maxScroll = Math.max(1, docHeight - viewHeight);

      targetProgressRef.current = clamp01(scrollY / maxScroll);

      // Keep exactly ~35% watermark opacity in the hero, easing up below the hero
      // so the dumbbell remains faintly visible behind the 85%-opaque #EDE8DF sections.
      const heroEl = document.getElementById("hero");
      const heroHeight = heroEl ? heroEl.offsetHeight : viewHeight;
      const fadeStart = heroHeight * 0.45;
      const fadeEnd = heroHeight * 0.95;
      const heroBlend = clamp01((scrollY - fadeStart) / Math.max(1, fadeEnd - fadeStart));
      targetOpacityRef.current =
        HERO_OPACITY + (SCROLLED_OPACITY - HERO_OPACITY) * heroBlend;
    };

    updateScrollTarget();
    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    window.addEventListener("resize", updateScrollTarget);

    const resizeObserver = new ResizeObserver(updateScrollTarget);
    resizeObserver.observe(document.documentElement);

    return () => {
      window.removeEventListener("scroll", updateScrollTarget);
      window.removeEventListener("resize", updateScrollTarget);
      resizeObserver.disconnect();
    };
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const smoothing = 1 - Math.exp(-8 * dt);

    currentProgressRef.current +=
      (targetProgressRef.current - currentProgressRef.current) * smoothing;

    if (spinRef.current) {
      spinRef.current.rotation.y =
        currentProgressRef.current * FULL_SCROLL_ROTATION;
    }

    currentOpacityRef.current +=
      (targetOpacityRef.current - currentOpacityRef.current) * smoothing;

    if (containerRef.current) {
      containerRef.current.style.opacity = currentOpacityRef.current.toFixed(3);
    }
  });

  return (
    <group ref={spinRef} position={[0, 0, 0]} scale={fixedScale}>
      {/* Slight fixed tilt while rotating purely around the world vertical (Y) axis */}
      <group rotation={[0.14, 0, -0.2]}>
        <Suspense fallback={null}>
          {USE_EXTERNAL_GLB ? (
            <ExternalDumbbellModel />
          ) : (
            <ProceduralHexDumbbell />
          )}
        </Suspense>
      </group>
    </group>
  );
}

export default function DumbbellScene({ isMobile }: { isMobile: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleVisibility = () => {
      setIsVisible(!document.hidden);
    };

    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{ opacity: HERO_OPACITY }}
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
    >
      <Canvas
        frameloop={isVisible ? "always" : "never"}
        dpr={isMobile ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [0, 0, 6], fov: isMobile ? 42 : 38 }}
        style={{ pointerEvents: "none" }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <ambientLight intensity={0.48} color="#f0ebe2" />
        <hemisphereLight args={["#f7f3ec", "#1f1d1b", 0.55]} />

        {/* Soft neutral front key light to preserve dark steel form */}
        <directionalLight
          position={[3.5, 5, 5]}
          intensity={1.35}
          color="#fff7ea"
        />

        {/* Strong rust-orange #C8481C edge/rim lights for crisp separation on light backgrounds */}
        <directionalLight
          position={[-5.5, 2.5, -2.5]}
          intensity={2.4}
          color="#c8481c"
        />
        <directionalLight
          position={[5.5, -1.8, -2.8]}
          intensity={1.9}
          color="#c8481c"
        />

        <Environment resolution={128} frames={1}>
          <Lightformer
            form="rect"
            intensity={1.3}
            color="#f5efe4"
            position={[0, 5, 3]}
            rotation={[Math.PI / 2.5, 0, 0]}
            scale={[10, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#c8481c"
            position={[-5, 1.5, -2]}
            rotation={[0, Math.PI / 2.4, 0]}
            scale={[6, 3.5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#c8481c"
            position={[5, -0.5, -2.5]}
            rotation={[0, -Math.PI / 2.2, 0]}
            scale={[6, 3.5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={0.9}
            color="#a9a299"
            position={[0, -4, 2]}
            rotation={[-Math.PI / 2.5, 0, 0]}
            scale={[8, 3, 1]}
          />
        </Environment>

        <DumbbellRig isMobile={isMobile} containerRef={containerRef} />
      </Canvas>
    </div>
  );
}
