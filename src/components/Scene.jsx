// Ảnh minh họa SVG thay cho ảnh chụp. Thay bằng <img> khi có ảnh thật.
const PALETTES = {
  hero: { bg: '#d9c7ad', sun: '#e9a46a', table: '#8a5a3c', cup: '#f7f5f0', bag: '#b33a27' },
  holiday: { bg: '#2f4a3a', sun: '#c9a24a', table: '#5a3a2a', cup: '#f7f5f0', bag: '#a83222' },
  quiz: { bg: '#e8d9c4', sun: '#b33a27', table: '#6e655f', cup: '#231f1e', bag: '#d08a2e' },
};

export default function Scene({ name = 'hero', label = '' }) {
  const c = PALETTES[name];
  return (
    <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="scene" role="img" aria-label={label}>
      <rect width="1200" height="700" fill={c.bg} />
      <circle cx="900" cy="230" r="150" fill={c.sun} opacity="0.55" />
      <rect y="500" width="1200" height="200" fill={c.table} />
      <rect y="500" width="1200" height="10" fill="#00000022" />
      {/* túi cà phê */}
      <g transform="translate(720 230)">
        <rect width="190" height="285" rx="10" fill={c.bag} />
        <rect width="190" height="34" rx="8" fill="#00000026" />
        <rect x="28" y="95" width="134" height="120" rx="4" fill="#f7f5f0" />
        <circle cx="95" cy="125" r="9" fill={c.bag} />
        <text x="95" y="165" textAnchor="middle" fontSize="15" letterSpacing="3" fill="#231f1e" fontFamily="Barlow Condensed, sans-serif">SOLTERRA</text>
      </g>
      {/* ly cà phê */}
      <g transform="translate(940 380)">
        <path d="M0 0 h130 v70 a65 55 0 0 1 -130 0 z" fill={c.cup} />
        <path d="M130 18 h22 a24 24 0 0 1 0 48 h-26" fill="none" stroke={c.cup} strokeWidth="12" />
        <ellipse cx="65" cy="2" rx="65" ry="11" fill="#3a2a22" />
        <path d="M40 -20 q-12 -26 0 -50 M70 -20 q-12 -26 0 -50 M100 -20 q-12 -26 0 -50" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.5" />
      </g>
      {[[640, 560, 20], [690, 590, -30], [1110, 575, 15], [600, 610, 40], [1150, 620, -20]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <ellipse rx="22" ry="15" fill="#2a1d17" />
          <path d="M-20 0 Q0 -7 20 0" stroke="#120c0a" strokeWidth="2.5" fill="none" />
        </g>
      ))}
    </svg>
  );
}
