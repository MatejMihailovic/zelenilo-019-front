const TILE_WIDTH = 160;

// Draws one repeatable tile of grass blades. The variation comes from a fixed formula rather than
// Math.random() so the lawn looks the same on every render.
function buildBlades({ count, height }) {
  return Array.from({ length: count }, (_, i) => {
    const noise = Math.abs(Math.sin((i + 1) * 12.9898) * 43758.5453) % 1;
    const x = ((i + noise * 0.8) * TILE_WIDTH) / count;
    const tip = height * (0.35 * noise);
    const lean = (noise - 0.5) * 12;
    return `M${(x - 2).toFixed(1)} ${height}Q${x.toFixed(1)} ${(height * 0.6).toFixed(1)} ${(x + lean).toFixed(1)} ${tip.toFixed(1)}Q${(x + 2).toFixed(1)} ${(height * 0.6).toFixed(1)} ${(x + 2.5).toFixed(1)} ${height}Z`;
  }).join("");
}

// A strip of grass that repeats across the full width of its container.
function Grass({ id, height, count, color, backColor, className }) {
  const blades = buildBlades({ count, height });
  return (
    <svg className={`absolute inset-x-0 bottom-0 w-full ${className}`} height={height}>
      <pattern id={id} width={TILE_WIDTH} height={height} patternUnits="userSpaceOnUse">
        {/* The same blades mirrored in a darker tone give the lawn depth. */}
        <path d={blades} fill={backColor} transform={`translate(${TILE_WIDTH} 0) scale(-1 1)`} />
        <path d={blades} fill={color} />
      </pattern>
      <rect width="100%" height={height} fill={`url(#${id})`} />
    </svg>
  );
}

function Wheel({ x, y, r }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="mow-wheel">
        <circle r={r} fill="#16240F" />
        <circle r={r * 0.55} fill="#ECE7D9" />
        <path d={`M0 ${-r * 0.5}V${r * 0.5}M${-r * 0.5} 0H${r * 0.5}`} stroke="#5C6758" strokeWidth="2.5" />
      </g>
    </g>
  );
}

// Ride-on mower with its driver, facing right.
function Mower() {
  return (
    <svg viewBox="0 0 170 120" className="mow-bounce h-full w-full overflow-visible">
      {/* Clippings thrown out behind the mower */}
      <g fill="#8CB139">
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse key={i} cx="16" cy="98" rx="4" ry="1.8" className="mow-clipping" style={{ animationDelay: `${i * -0.18}s` }} />
        ))}
      </g>
      {/* Seat */}
      <path d="M34 48q-6 0-5 7l3 20h36v-8H42l-2-14q-1-5-6-5z" fill="#16240F" />
      {/* Driver: legs, body, arm, head, cap */}
      <path d="M52 64h24l10 20" fill="none" stroke="#2B4524" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M44 66l3-26q1-8 9-8t9 8l1 26z" fill="#5B7D47" />
      <path d="M58 40l12 13 16-3" fill="none" stroke="#5B7D47" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="87" cy="50" r="4" fill="#E3B48C" />
      <circle cx="58" cy="20" r="10" fill="#E3B48C" />
      <path d="M47 19q0-12 11-12 9 0 11 8l9 2v3H47z" fill="#16240F" />
      {/* Steering column */}
      <path d="M84 44l9 12M89 50l7 24" stroke="#16240F" strokeWidth="4" strokeLinecap="round" />
      {/* Body, bonnet and cutting deck */}
      <path d="M22 72h70l5-14q1-3 5-3h34q14 0 16 14l2 21H24q-6 0-6-8t4-10z" fill="#AECA59" />
      <path d="M97 72h57M130 62h16" stroke="#8CB139" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="150" cy="74" r="4" fill="#F7F5EE" />
      <path d="M62 90h54l5 12H57z" fill="#3B5C31" />
      <Wheel x={38} y={94} r={20} />
      <Wheel x={138} y={100} r={14} />
    </svg>
  );
}

// Decorative strip: a mower drives across the bottom of the landing section, leaving short grass
// behind it; the grass then grows back and it starts again. It sticks to the bottom of the screen
// while the landing section is in view, so it is visible right away on phones too.
//
// `.mow-pass` moves right carrying both the mower and a window onto the tall grass; `.mow-counter`
// moves the grass left by the same amount, so the grass stands still while the window uncovers
// the cut lawn. Only transforms are animated, which keeps it smooth on phones. Keyframes: index.css.
export default function MowingLawn() {
  return (
    <div aria-hidden="true" className="pointer-events-none sticky bottom-0 z-10 h-20 overflow-hidden sm:h-28">
      <Grass id="grass-cut" height={16} count={34} color="#8CB139" backColor="#5B7D47" className="mb-1.5" />

      <div className="mow-pass absolute inset-0">
        <div className="absolute inset-0 overflow-hidden">
          <div className="mow-counter absolute inset-0">
            <div className="mow-grow absolute inset-0">
              <Grass id="grass-tall" height={38} count={30} color="#5B7D47" backColor="#3B5C31" className="mb-1.5" />
            </div>
          </div>
        </div>
        <div className="absolute bottom-1.5 right-full h-[4.25rem] w-24 translate-x-3 sm:h-24 sm:w-[8.5rem]">
          <Mower />
        </div>
      </div>

      <Grass id="grass-front" height={9} count={40} color="#AECA59" backColor="#8CB139" className="mb-1" />
      <div className="absolute inset-x-0 bottom-0 h-1.5 bg-moss" />
    </div>
  );
}
