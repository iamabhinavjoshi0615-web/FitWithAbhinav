"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

// Local X-span of the blueprint hex dumbbell (used for exact viewport sizing).
const DUMBBELL_LOCAL_WIDTH = 3.92;

// One and a quarter full turns across the entire page scroll as it sweeps through the background.
const FULL_SCROLL_ROTATION = Math.PI * 2.5;

// In the transparent hero: 30% opacity behind the athlete photo.
// Below the hero, sections use bg-[#EDE8DF]/85 (only 15% transparent), so setting wrapper
// opacity to 1.0 yields a clean, consistent ~15% effective blueprint opacity behind all text.
const HERO_LINE_OPACITY = 0.3;
const SCROLLED_WRAPPER_OPACITY = 1.0;

function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function createHexPrismEdges(
  radius: number,
  depth: number,
  bevel: number,
  thresholdAngle = 16
): THREE.EdgesGeometry {
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3 + Math.PI / 6;
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(px, py);
    else shape.lineTo(px, py);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelSegments: bevel > 0 ? 1 : 0,
    steps: 1,
    bevelSize: bevel,
    bevelThickness: bevel,
  });
  geo.center();
  geo.rotateY(Math.PI / 2);

  const edges = new THREE.EdgesGeometry(geo, thresholdAngle);
  geo.dispose();
  return edges;
}

function createCircleLoopGeometry(radius: number, segments = 32): THREE.BufferGeometry {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    points.push(new THREE.Vector3(0, Math.cos(a) * radius, Math.sin(a) * radius));
  }
  return new THREE.BufferGeometry().setFromPoints(points);
}

/** Clean longitudinal blueprint outline lines for the handle cylinder (no triangle wireframe). */
function createHandleProfileLines(
  xStart: number,
  xEnd: number,
  radius: number,
  lines = 4
): THREE.BufferGeometry {
  const vertices: number[] = [];
  for (let i = 0; i < lines; i++) {
    const a = (i / lines) * Math.PI * 2;
    const y = Math.cos(a) * radius;
    const z = Math.sin(a) * radius;
    vertices.push(xStart, y, z, xEnd, y, z);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  return geo;
}

function BlueprintHexDumbbell({
  material,
}: {
  material: THREE.LineBasicMaterial;
}) {
  const geometries = useMemo(() => {
    const outerHex = createHexPrismEdges(0.62, 0.56, 0.06, 16);
    const innerHex = createHexPrismEdges(0.49, 0.22, 0.03, 18);
    const endCapRing = createCircleLoopGeometry(0.38, 36);
    const centerBore = createCircleLoopGeometry(0.11, 24);
    const collarRing = createCircleLoopGeometry(0.18, 28);
    const gripRing = createCircleLoopGeometry(0.132, 24);
    const handleLines = createHandleProfileLines(-1.02, 1.02, 0.13, 6);
    const collarLines = createHandleProfileLines(-1.08, -0.82, 0.17, 4);
    const collarLinesR = createHandleProfileLines(0.82, 1.08, 0.17, 4);

    return {
      outerHex,
      innerHex,
      endCapRing,
      centerBore,
      collarRing,
      gripRing,
      handleLines,
      collarLines,
      collarLinesR,
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  // Sparse evenly-spaced rings along the center grip to suggest knurling like a blueprint
  const knurlRingXs = [-0.62, -0.46, -0.3, -0.14, 0.0, 0.14, 0.3, 0.46, 0.62];

  return (
    <group>
      {/* Handle longitudinal outline lines */}
      <lineSegments geometry={geometries.handleLines} material={material} />
      <lineSegments geometry={geometries.collarLines} material={material} />
      <lineSegments geometry={geometries.collarLinesR} material={material} />

      {/* Handle knurling indicator rings */}
      {knurlRingXs.map((x) => (
        <lineLoop
          key={`knurl-${x}`}
          position={[x, 0, 0]}
          geometry={geometries.gripRing}
          material={material}
        />
      ))}

      {/* Collar rings where handle meets each head */}
      {[-1.08, -0.82, 0.82, 1.08].map((x) => (
        <lineLoop
          key={`collar-${x}`}
          position={[x, 0, 0]}
          geometry={geometries.collarRing}
          material={material}
        />
      ))}

      {/* Left & Right hex heads — clean outline edges only, zero solid faces */}
      {[-1, 1].map((side) => (
        <group key={`head-${side}`} position={[side * 1.49, 0, 0]}>
          <lineSegments
            geometry={geometries.outerHex}
            position={[side * 0.09, 0, 0]}
            material={material}
          />
          <lineSegments
            geometry={geometries.innerHex}
            position={[side * -0.24, 0, 0]}
            material={material}
          />
          <lineLoop
            position={[side * 0.43, 0, 0]}
            geometry={geometries.endCapRing}
            material={material}
          />
          <lineLoop
            position={[side * 0.43, 0, 0]}
            geometry={geometries.centerBore}
            material={material}
          />
        </group>
      ))}
    </group>
  );
}

function DumbbellRig({
  isMobile,
  containerRef,
}: {
  isMobile: boolean;
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const moverRef = useRef<THREE.Group>(null);
  const spinRef = useRef<THREE.Group>(null);
  const { viewport, size } = useThree();

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const targetOpacityRef = useRef(HERO_LINE_OPACITY);
  const currentOpacityRef = useRef(HERO_LINE_OPACITY);

  // Single opaque rust-orange #C8481C line material; wrapper CSS opacity handles blending
  // cleanly with zero double-alpha darkening where blueprint lines intersect.
  const lineMaterial = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: "#c8481c",
      }),
    []
  );

  useEffect(() => {
    return () => {
      lineMaterial.dispose();
    };
  }, [lineMaterial]);

  // Size: ~60% viewport width on desktop, ~85% on mobile — fully visible with no clipping.
  const targetWidthRatio = isMobile ? 0.85 : 0.6;
  const fixedScale = (viewport.width * targetWidthRatio) / DUMBBELL_LOCAL_WIDTH;

  // Starting vertical position in the hero (centred behind the athlete photo, below headline & paragraph).
  const halfHeightWorld = fixedScale * 0.92;
  const preferredBottomRatio = isMobile ? 0.43 : 0.21;
  const minSafeY = -viewport.height / 2 + halfHeightWorld + viewport.height * 0.03;
  const maxSafeY = viewport.height / 2 - halfHeightWorld - viewport.height * 0.03;
  const heroStartY = Math.max(
    minSafeY,
    Math.min(maxSafeY, -viewport.height / 2 + viewport.height * preferredBottomRatio)
  );

  useEffect(() => {
    const updateScrollTarget = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const docHeight = document.documentElement.scrollHeight;
      const viewHeight = window.innerHeight;
      const maxScroll = Math.max(1, docHeight - viewHeight);

      targetProgressRef.current = clamp01(scrollY / maxScroll);

      // Ease wrapper opacity from 0.30 in the transparent hero up to 1.0 under the 85%-opaque
      // bone sections so the blueprint stays crisp and visible (~15% net opacity) all the way down.
      const heroEl = document.getElementById("hero");
      const heroHeight = heroEl ? heroEl.offsetHeight : viewHeight;
      const blendStart = heroHeight * 0.35;
      const blendEnd = heroHeight * 0.85;
      const blend = clamp01((scrollY - blendStart) / Math.max(1, blendEnd - blendStart));
      targetOpacityRef.current =
        HERO_LINE_OPACITY + (SCROLLED_WRAPPER_OPACITY - HERO_LINE_OPACITY) * blend;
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
  }, [size.width, size.height]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const smoothing = 1 - Math.exp(-7 * dt);

    currentProgressRef.current +=
      (targetProgressRef.current - currentProgressRef.current) * smoothing;
    const p = currentProgressRef.current;

    if (moverRef.current) {
      // Smooth sweeping path across the whole viewport as you scroll:
      // starts centred behind the athlete photo, then glides right -> left -> right -> centre.
      const travelBlend = clamp01(p / 0.14);
      const easeTravel = travelBlend * travelBlend * (3 - 2 * travelBlend);

      const sweepX =
        Math.sin(p * Math.PI * 2.5) * viewport.width * (isMobile ? 0.14 : 0.24) * easeTravel;
      const baseMidY = Math.sin(p * Math.PI * 3) * viewport.height * (isMobile ? 0.18 : 0.2);
      const posY = heroStartY + (baseMidY - heroStartY) * easeTravel;

      moverRef.current.position.x = sweepX;
      moverRef.current.position.y = posY;
    }

    if (spinRef.current) {
      spinRef.current.rotation.y = 0.38 + p * FULL_SCROLL_ROTATION;
      spinRef.current.rotation.x = 0.16 + Math.sin(p * Math.PI * 2) * 0.26;
      spinRef.current.rotation.z = -0.14 + Math.cos(p * Math.PI * 2) * 0.18;
    }

    currentOpacityRef.current +=
      (targetOpacityRef.current - currentOpacityRef.current) * smoothing;
    if (containerRef.current) {
      containerRef.current.style.opacity = currentOpacityRef.current.toFixed(3);
    }
  });

  return (
    <group ref={moverRef} position={[0, heroStartY, 0]} scale={fixedScale}>
      <group ref={spinRef} rotation={[0.16, 0.38, -0.14]}>
        <BlueprintHexDumbbell material={lineMaterial} />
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
      style={{ opacity: HERO_LINE_OPACITY }}
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen will-change-[opacity,transform]"
    >
      <Canvas
        frameloop={isVisible ? "always" : "never"}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, 7], fov: isMobile ? 40 : 34 }}
        style={{ pointerEvents: "none" }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <DumbbellRig isMobile={isMobile} containerRef={containerRef} />
      </Canvas>
    </div>
  );
}
