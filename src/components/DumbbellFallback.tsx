export function DumbbellFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 flex h-screen w-screen items-end justify-center overflow-hidden pb-[31vh] md:pb-[9vh]"
    >
      <svg
        viewBox="0 0 420 180"
        fill="none"
        className="h-auto w-[85vw] max-w-none -rotate-[8deg] opacity-30 md:w-[60vw]"
        stroke="#C8481C"
        strokeWidth="1.25"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* Handle outline */}
        <line x1="126" y1="81" x2="294" y2="81" />
        <line x1="126" y1="99" x2="294" y2="99" />
        {/* Knurling rings */}
        {[150, 166, 182, 198, 214, 230, 246, 262, 278].map((x) => (
          <line key={x} x1={x} y1="81" x2={x} y2="99" />
        ))}
        {/* Collars */}
        <rect x="114" y="75" width="12" height="30" />
        <rect x="294" y="75" width="12" height="30" />
        {/* Left hex head blueprint */}
        <polygon points="48,38 96,38 114,64 114,116 96,142 48,142 30,116 30,64" />
        <line x1="48" y1="38" x2="48" y2="142" />
        <line x1="96" y1="38" x2="96" y2="142" />
        <ellipse cx="48" cy="90" rx="14" ry="30" />
        {/* Right hex head blueprint */}
        <polygon points="324,38 372,38 390,64 390,116 372,142 324,142 306,116 306,64" />
        <line x1="324" y1="38" x2="324" y2="142" />
        <line x1="372" y1="38" x2="372" y2="142" />
        <ellipse cx="372" cy="90" rx="14" ry="30" />
      </svg>
    </div>
  );
}
