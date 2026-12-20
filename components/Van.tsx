export default function Van({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 620 260" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="vb" x1="0" y1="40" x2="0" y2="205" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#dfe4ea" />
        </linearGradient>
        <linearGradient id="vg" x1="160" y1="50" x2="240" y2="110" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2b3a4d" />
          <stop offset="1" stopColor="#101822" />
        </linearGradient>
      </defs>
      <ellipse cx="310" cy="232" rx="290" ry="12" fill="#000" opacity=".18" />
      {/* Karosserie */}
      <path
        d="M70 128 C110 112 140 104 162 92 L228 46 C234 42 240 40 248 40 H566 C580 40 590 50 590 64 V196 C590 202 585 206 579 206 H40 C33 206 28 201 28 194 V160 C28 144 46 136 70 128Z"
        fill="url(#vb)"
        stroke="#c3cad3"
        strokeWidth="2"
      />
      {/* Fenster */}
      <path d="M172 96 L232 54 C236 51 240 50 245 50 H300 V100 H178 C172 100 169 98 172 96Z" fill="url(#vg)" />
      <path d="M248 56 L290 56" stroke="#fff" strokeOpacity=".18" strokeWidth="4" strokeLinecap="round" />
      {/* Linien */}
      <path d="M300 50 V196" stroke="#c3cad3" strokeWidth="2" />
      <path d="M402 46 V196" stroke="#c3cad3" strokeWidth="2" />
      <path d="M40 150 H590" stroke="#c3cad3" strokeWidth="1.5" />
      <rect x="280" y="118" width="12" height="4" rx="2" fill="#8a96a4" />
      <rect x="384" y="118" width="12" height="4" rx="2" fill="#8a96a4" />
      {/* Akzentstreifen */}
      <path d="M302 164 H590 V176 H302Z" fill="var(--accent, #f5b301)" />
      {/* Licht & Stoßstange */}
      <path d="M32 142 C40 136 56 132 66 132 L62 146 H34Z" fill="#ffe8a3" />
      <rect x="28" y="182" width="70" height="20" rx="8" fill="#2a323c" />
      <rect x="560" y="184" width="32" height="18" rx="6" fill="#2a323c" />
      <rect x="582" y="70" width="8" height="40" rx="3" fill="#e2564b" />
      {/* Radkästen */}
      <circle cx="150" cy="206" r="44" fill="#1c232c" />
      <circle cx="490" cy="206" r="44" fill="#1c232c" />
      {/* Räder */}
      <g className="wheel">
        <circle cx="150" cy="206" r="36" fill="#11161c" />
        <circle cx="150" cy="206" r="19" fill="#b8c0ca" />
        <circle cx="150" cy="206" r="6" fill="#5b6672" />
        <path d="M150 189 V223 M133 206 H167" stroke="#7c8793" strokeWidth="3" />
      </g>
      <g className="wheel">
        <circle cx="490" cy="206" r="36" fill="#11161c" />
        <circle cx="490" cy="206" r="19" fill="#b8c0ca" />
        <circle cx="490" cy="206" r="6" fill="#5b6672" />
        <path d="M490 189 V223 M473 206 H507" stroke="#7c8793" strokeWidth="3" />
      </g>
    </svg>
  );
}
