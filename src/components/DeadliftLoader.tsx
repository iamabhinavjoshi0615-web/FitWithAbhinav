"use client";

import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "fwa_loader_seen";
const REP_DURATION_MS = 1600;
const MIN_DURATION_MS = 1600;
const MAX_DURATION_MS = 3000;
const SLIDE_EXIT_MS = 600;
const FADE_EXIT_MS = 400;

// Anatomical & barbell constants in viewBox 0 0 320 216
const Y_FLOOR = 192;
const R_PLATE = 22;
const X_ANKLE = 160;
const Y_ANKLE = 185;
const L_SHIN = 35;
const L_THIGH = 36;
const L_TORSO = 48;
const L_ARM = 60.0;
const L_NECK = 16;

interface Vec2 {
  x: number;
  y: number;
}

function perp(ax: number, ay: number, bx: number, by: number): Vec2 {
  const dx = bx - ax;
  const dy = by - ay;
  const len = Math.hypot(dx, dy) || 1;
  // Normal pointing to the "front" (right/down relative to upward vector)
  return { x: -dy / len, y: dx / len };
}

function buildTaperedLimb(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  rStart: number,
  rEnd: number,
  backBulge = 0,
  frontBulge = 0
): string {
  const n = perp(ax, ay, bx, by);
  const mx = (ax + bx) * 0.5;
  const my = (ay + by) * 0.5;
  // Back side is -n when vector goes upward (dy < 0 => nx > 0 => -n points left/back)
  const aBackX = ax - n.x * rStart;
  const aBackY = ay - n.y * rStart;
  const aFrontX = ax + n.x * rStart;
  const aFrontY = ay + n.y * rStart;

  const bBackX = bx - n.x * rEnd;
  const bBackY = by - n.y * rEnd;
  const bFrontX = bx + n.x * rEnd;
  const bFrontY = by + n.y * rEnd;

  const cBackX = mx - n.x * ((rStart + rEnd) * 0.5 + backBulge);
  const cBackY = my - n.y * ((rStart + rEnd) * 0.5 + backBulge);
  const cFrontX = mx + n.x * ((rStart + rEnd) * 0.5 + frontBulge);
  const cFrontY = my + n.y * ((rStart + rEnd) * 0.5 + frontBulge);

  return [
    `M ${aBackX.toFixed(1)} ${aBackY.toFixed(1)}`,
    `Q ${cBackX.toFixed(1)} ${cBackY.toFixed(1)} ${bBackX.toFixed(1)} ${bBackY.toFixed(1)}`,
    `A ${rEnd} ${rEnd} 0 0 1 ${bFrontX.toFixed(1)} ${bFrontY.toFixed(1)}`,
    `Q ${cFrontX.toFixed(1)} ${cFrontY.toFixed(1)} ${aFrontX.toFixed(1)} ${aFrontY.toFixed(1)}`,
    `A ${rStart} ${rStart} 0 0 1 ${aBackX.toFixed(1)} ${aBackY.toFixed(1)}`,
    "Z",
  ].join(" ");
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function solvePose(p: number) {
  const clamped = Math.max(0, Math.min(1, p));

  // Knees extend smoothly together with hips; shin reaches vertical around p=0.62
  const kneeT = Math.min(1, clamped / 0.62);
  const shinDeg = 16 * Math.pow(1 - kneeT, 1.35);
  const shinRad = (shinDeg * Math.PI) / 180;
  const knee: Vec2 = {
    x: X_ANKLE + L_SHIN * Math.sin(shinRad),
    y: Y_ANKLE - L_SHIN * Math.cos(shinRad),
  };

  // Thigh rotates smoothly from commanding deadlift hinge (~64°) to upright lockout (0°)
  const thighDeg = 64 * Math.pow(1 - clamped, 1.05);
  const thighRad = (thighDeg * Math.PI) / 180;
  const hip: Vec2 = {
    x: knee.x - L_THIGH * Math.sin(thighRad),
    y: knee.y - L_THIGH * Math.cos(thighRad),
  };

  // Rigid flat back: holds solid angle off floor, extends steadily to 0° lockout
  const backDeg = 58 * Math.pow(1 - Math.pow(clamped, 1.35), 1.05);
  const backRad = (backDeg * Math.PI) / 180;
  const shoulder: Vec2 = {
    x: hip.x + L_TORSO * Math.sin(backRad),
    y: hip.y - L_TORSO * Math.cos(backRad),
  };

  // Straight locked arms hanging vertically under shoulders; bar grazes shins & rests against front of thighs at lockout
  const armDeg = 5 * (1 - clamped) - 9 * clamped;
  const armRad = (armDeg * Math.PI) / 180;
  const bar: Vec2 = {
    x: shoulder.x - L_ARM * Math.sin(armRad),
    y: Math.min(Y_FLOOR - R_PLATE, shoulder.y + L_ARM * Math.cos(armRad)),
  };

  // Neutral neck tracking spine (no cranked head upward)
  const neckDeg = backDeg * 0.7;
  const neckRad = (neckDeg * Math.PI) / 180;
  const headCenter: Vec2 = {
    x: shoulder.x + L_NECK * Math.sin(neckRad),
    y: shoulder.y - L_NECK * Math.cos(neckRad),
  };

  return { shinDeg, thighDeg, backDeg, neckDeg, knee, hip, shoulder, bar, headCenter };
}

function repPhaseToProgress(repT: number): number {
  // 0.00-0.06: tension brace on floor
  // 0.06-0.50: strong pull up to lockout
  // 0.50-0.64: lockout hold
  // 0.64-0.94: controlled lowering to floor
  // 0.94-1.00: touch & reset
  if (repT < 0.06) return 0;
  if (repT < 0.5) return easeInOutCubic((repT - 0.06) / 0.44);
  if (repT < 0.64) return 1;
  if (repT < 0.94) return 1 - easeInOutCubic((repT - 0.64) / 0.3);
  return 0;
}

function buildPaths(pose: ReturnType<typeof solvePose>) {
  const { knee, hip, shoulder, headCenter, neckDeg } = pose;

  // Athletic shin (tapered ankle to knee, subtle calf curve behind)
  const shinPath = buildTaperedLimb(X_ANKLE, Y_ANKLE, knee.x, knee.y, 4.3, 6.2, 2.8, 0.3);

  // Strong thigh (knee to hip, subtle hamstring & quad curves)
  const thighPath = buildTaperedLimb(knee.x, knee.y, hip.x, hip.y, 6.5, 9.8, 1.8, 2.2);

  // Rigid flat torso (hip/glute to shoulder, flat neutral spine on back, proud chest front)
  const torsoPath = buildTaperedLimb(hip.x, hip.y, shoulder.x, shoulder.y, 9.4, 9.2, 0.2, 1.8);

  // Neck connecting upper torso cleanly to base of head
  const neckPath = buildTaperedLimb(
    shoulder.x - 1,
    shoulder.y - 1,
    headCenter.x,
    headCenter.y + 3,
    4.6,
    4.1,
    0,
    0
  );

  // Straight locked arm hanging vertically from shoulder to grip/bar center
  const armPath = buildTaperedLimb(
    pose.bar.x,
    pose.bar.y,
    shoulder.x,
    shoulder.y,
    3.6,
    5.6,
    0.8,
    0.9
  );

  // Clean athletic head profile (facing right)
  const headTransform = `translate(${headCenter.x.toFixed(1)} ${headCenter.y.toFixed(1)}) rotate(${(neckDeg * 0.55).toFixed(1)})`;

  const shoulderTransform = `translate(${shoulder.x.toFixed(1)} ${shoulder.y.toFixed(1)})`;

  return { shinPath, thighPath, torsoPath, neckPath, armPath, headTransform, shoulderTransform };
}

// Precompute frame 0 (setup position, plates resting cleanly on floor) for instant SSR paint
const INITIAL_POSE = solvePose(0);
const INITIAL_PATHS = buildPaths(INITIAL_POSE);

// Small matte chalk dust puffs near the floor contact point of the plate
const CHALK_SPECS = [
  { dx: -16, dy: -5, r: 2.8, delay: 0.0 },
  { dx: -26, dy: -11, r: 2.2, delay: 0.08 },
  { dx: -9, dy: -14, r: 1.9, delay: 0.12 },
  { dx: 15, dy: -6, r: 2.6, delay: 0.02 },
  { dx: 24, dy: -13, r: 2.0, delay: 0.1 },
  { dx: 7, dy: -16, r: 1.7, delay: 0.14 },
] as const;

export function DeadliftLoader() {
  const [hidden, setHidden] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const shinRef = useRef<SVGPathElement>(null);
  const thighRef = useRef<SVGPathElement>(null);
  const torsoRef = useRef<SVGPathElement>(null);
  const neckRef = useRef<SVGPathElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const armRef = useRef<SVGPathElement>(null);
  const shoulderCapRef = useRef<SVGCircleElement>(null);
  const plateGroupRef = useRef<SVGGElement>(null);
  const chalkRefs = useRef<(SVGCircleElement | null)[]>([]);
  const startTimeRef = useRef<number | null>(null);
  const exitingRef = useRef(false);

  useEffect(() => {
    // Only trust the pre-hydration data attribute (set by the inline <script>
    // when a previous visit in this session already showed the loader).
    // Checking sessionStorage directly breaks under React StrictMode double-mount.
    if (document.documentElement.dataset.fwaLoaderSeen === "1") {
      const frame = requestAnimationFrame(() => setHidden(true));
      return () => cancelAnimationFrame(frame);
    }

    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore storage errors in private browsing
    }

    if (startTimeRef.current === null) {
      startTimeRef.current = performance.now();
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const applyPose = (p: number) => {
      const pose = solvePose(p);
      const paths = buildPaths(pose);
      shinRef.current?.setAttribute("d", paths.shinPath);
      thighRef.current?.setAttribute("d", paths.thighPath);
      torsoRef.current?.setAttribute("d", paths.torsoPath);
      neckRef.current?.setAttribute("d", paths.neckPath);
      headRef.current?.setAttribute("transform", paths.headTransform);
      armRef.current?.setAttribute("d", paths.armPath);
      shoulderCapRef.current?.setAttribute("transform", paths.shoulderTransform);
      plateGroupRef.current?.setAttribute(
        "transform",
        `translate(${pose.bar.x.toFixed(1)} ${pose.bar.y.toFixed(1)})`
      );
    };

    const applyChalk = (repT: number) => {
      // Puff appears right when plates break off the floor (0.06 -> 0.42)
      const windowStart = 0.06;
      const windowLen = 0.36;
      const raw = (repT - windowStart) / windowLen;
      CHALK_SPECS.forEach((spec, idx) => {
        const el = chalkRefs.current[idx];
        if (!el) return;
        const local = (raw - spec.delay) / (1 - spec.delay);
        if (local <= 0 || local >= 1) {
          el.setAttribute("opacity", "0");
          return;
        }
        const spread = 1 - Math.pow(1 - local, 2);
        const cx = INITIAL_POSE.bar.x + spec.dx * (0.4 + 0.9 * spread);
        const cy = Y_FLOOR - 1.5 + spec.dy * spread;
        const r = spec.r * (0.65 + 0.95 * spread);
        const opacity = Math.sin(local * Math.PI) * 0.55;
        el.setAttribute("cx", cx.toFixed(1));
        el.setAttribute("cy", cy.toFixed(1));
        el.setAttribute("r", r.toFixed(1));
        el.setAttribute("opacity", opacity.toFixed(3));
      });
    };

    const startTime = startTimeRef.current;
    let rafId = 0;
    let exitTimer: number | undefined;
    let pageLoaded = document.readyState === "complete";

    const handleLoad = () => {
      pageLoaded = true;
    };
    if (!pageLoaded) {
      window.addEventListener("load", handleLoad, { once: true });
    }

    const triggerExit = () => {
      if (exitingRef.current) return;
      exitingRef.current = true;
      document.body.style.overflow = prevOverflow;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = "scaleX(1)";
      }
      const overlay = overlayRef.current;
      if (overlay) {
        if (prefersReducedMotion) {
          overlay.style.transition = `opacity ${FADE_EXIT_MS}ms ease-out`;
          overlay.style.opacity = "0";
        } else {
          overlay.style.transition = `transform ${SLIDE_EXIT_MS}ms cubic-bezier(0.76, 0, 0.24, 1)`;
          overlay.style.transform = "translateY(-100%)";
        }
      }
      exitTimer = window.setTimeout(
        () => {
          document.documentElement.dataset.fwaLoaderSeen = "1";
          setHidden(true);
        },
        prefersReducedMotion ? FADE_EXIT_MS + 40 : SLIDE_EXIT_MS + 40
      );
    };

    if (prefersReducedMotion) {
      // Show a crisp, still mid-setup deadlift pose and fade out cleanly
      applyPose(0.28);
      applyChalk(0);
    }

    const tick = (now: number) => {
      const elapsed = now - startTime;

      // Smooth progress bar fill across the minimum 1.6s window (nudges to 100% on exit)
      if (progressBarRef.current) {
        const progress = Math.min(1, elapsed / MIN_DURATION_MS);
        progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      if (!prefersReducedMotion) {
        const repT = (elapsed % REP_DURATION_MS) / REP_DURATION_MS;
        applyPose(repPhaseToProgress(repT));
        applyChalk(repT);
      }

      if (exitingRef.current) return;

      if ((elapsed >= MIN_DURATION_MS && pageLoaded) || elapsed >= MAX_DURATION_MS) {
        triggerExit();
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    if (!exitingRef.current) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
      window.removeEventListener("load", handleLoad);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (hidden) return null;

  return (
    <>
      <style>{`html[data-fwa-loader-seen="1"] #fwa-loader{display:none!important}`}</style>
      <div
        id="fwa-loader"
        ref={overlayRef}
        role="status"
        aria-live="polite"
        aria-label="Loading FitWithAbhinav"
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-charcoal px-6 text-bone"
      >
        <div className="flex w-full max-w-[320px] flex-col items-center sm:max-w-[360px]">
          <svg
            viewBox="0 0 320 216"
            className="h-auto w-full overflow-visible"
            aria-hidden="true"
          >
            {/* Floor line */}
            <line
              x1="56"
              y1={Y_FLOOR}
              x2="264"
              y2={Y_FLOOR}
              stroke="#34302B"
              strokeWidth="1.5"
            />

            {/* Matte chalk dust puffs triggered when plates leave the floor */}
            <g>
              {CHALK_SPECS.map((_, idx) => (
                <circle
                  key={idx}
                  ref={(el) => {
                    chalkRefs.current[idx] = el;
                  }}
                  cx={INITIAL_POSE.bar.x}
                  cy={Y_FLOOR - 2}
                  r="2"
                  fill="#EDE8DF"
                  opacity="0"
                />
              ))}
            </g>

            {/* Lifter silhouette — bone white #EDE8DF */}
            <g fill="#EDE8DF">
              {/* Flat planted athletic shoe */}
              <path
                d={`M ${X_ANKLE - 9} ${Y_FLOOR} L ${X_ANKLE - 9} ${Y_ANKLE + 1} Q ${X_ANKLE - 9} ${Y_ANKLE - 2} ${X_ANKLE - 4} ${Y_ANKLE - 2} L ${X_ANKLE + 5} ${Y_ANKLE - 1} L ${X_ANKLE + 19} ${Y_FLOOR - 4} Q ${X_ANKLE + 22} ${Y_FLOOR - 3} ${X_ANKLE + 22} ${Y_FLOOR} Z`}
              />

              {/* Shin / Calf */}
              <path ref={shinRef} d={INITIAL_PATHS.shinPath} />

              {/* Thigh / Hamstring */}
              <path ref={thighRef} d={INITIAL_PATHS.thighPath} />

              {/* Rigid neutral flat torso */}
              <path ref={torsoRef} d={INITIAL_PATHS.torsoPath} />

              {/* Neck */}
              <path ref={neckRef} d={INITIAL_PATHS.neckPath} />

              {/* Athletic head side profile (no cartoon features) */}
              <g ref={headRef} transform={INITIAL_PATHS.headTransform}>
                <path d="M -9 -3 C -9 -10 -3 -13 3 -12 C 8 -11 10 -7 10 -2 L 11.5 1.5 L 10 3 C 10 6.5 8 9.5 4.5 10.5 L -2 10.5 C -6.5 9.5 -9 5 -9 -3 Z" />
              </g>

              {/* Straight locked arm with subtle charcoal seam for clarity at lockout */}
              <path
                ref={armRef}
                d={INITIAL_PATHS.armPath}
                stroke="#161513"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              {/* Seamless rounded deltoid cap blending arm naturally into torso */}
              <circle
                ref={shoulderCapRef}
                transform={INITIAL_PATHS.shoulderTransform}
                r="6.2"
                fill="#EDE8DF"
              />
            </g>

            {/* Loaded Olympic plate — rust orange #C8481C */}
            <g
              ref={plateGroupRef}
              transform={`translate(${INITIAL_POSE.bar.x.toFixed(1)} ${INITIAL_POSE.bar.y.toFixed(1)})`}
            >
              <circle
                r={R_PLATE}
                fill="#C8481C"
                stroke="#161513"
                strokeWidth="1.6"
              />
              <circle
                r={15.2}
                fill="none"
                stroke="#A63914"
                strokeWidth="1.4"
              />
              <circle r={5.4} fill="#161513" />
              <circle r={2.3} fill="#EDE8DF" />
            </g>
          </svg>

          {/* Wordmark in Anton */}
          <p className="font-poster mt-3 text-3xl tracking-[0.04em] text-bone sm:text-4xl">
            FitWithAbhinav
          </p>

          {/* Thin progress line filling like a loading bar */}
          <div className="mt-4 h-[2px] w-48 overflow-hidden bg-rule sm:w-56">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-rust"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
