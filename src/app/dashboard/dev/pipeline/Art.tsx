export default function Art() {
  return (
    <svg
      className="sky"
      viewBox="0 0 420 210"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sunset" x1="0" y1="0" x2=".4" y2="1">
          <stop stopColor="#30291f" />
          <stop offset=".58" stopColor="#a27b40" />
          <stop offset="1" stopColor="#f1cf89" />
        </linearGradient>
        <linearGradient id="fade">
          <stop stopColor="#191816" />
          <stop offset="1" stopColor="#191816" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sun" x2="0" y2="1">
          <stop stopColor="#fff1bd" />
          <stop offset="1" stopColor="#ecb153" />
        </linearGradient>
      </defs>
      <path d="M0 0H420V210H0Z" fill="url(#sunset)" />
      {[40, 57, 78, 103].map((r) => (
        <circle
          key={r}
          cx="303"
          cy="124"
          r={r}
          fill="none"
          stroke="#ffecca"
          strokeOpacity=".19"
        />
      ))}
      <circle cx="303" cy="124" r="39" fill="url(#sun)" />
      <path
        d="M0 167L132 91L165 116L196 103L245 136L296 153L343 129L395 108L420 118V210H0"
        fill="#886633"
      />
      <path
        d="M0 180L132 119L174 139L222 125L293 165L365 135L420 90V210H0"
        fill="#624b2f"
      />
      <path d="M0 129Q121 102 189 151T329 167L420 136V210H0" fill="#3b3428" />
      <path d="M0 172Q172 146 248 185T420 158V210H0" fill="#26231e" />
      <path d="M0 0H220V210H0Z" fill="url(#fade)" />
      <path
        d="M100 142C210 165 268 47 199 71C144 92 235 136 318 46"
        fill="none"
        stroke="#fff"
        strokeWidth="1.6"
        strokeDasharray="4 5"
        opacity=".79"
      />
      <g transform="translate(306 25) rotate(-9)">
        <path d="M0 15L56 0L26 39L19 23Z" fill="#fff" />
        <path d="M19 23L56 0L13 20L11 34Z" fill="#f1dcab" />
        <path d="M11 34L19 23L22 29Z" fill="#aa8b5d" />
      </g>
      {[
        [154, 45],
        [261, 29],
        [377, 74],
        [282, 70],
        [223, 38],
        [397, 36],
      ].map(([x, y]) => (
        <path
          key={x}
          transform={"translate(" + x + " " + y + ")"}
          d="M0 -4L1 -1L4 0L1 1L0 4L-1 1L-4 0L-1 -1Z"
          fill="#fff"
          opacity=".86"
        />
      ))}
    </svg>
  );
}
