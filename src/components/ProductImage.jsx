// Hình minh họa SVG tự vẽ, thay bằng ảnh chụp sản phẩm thật khi có.
const BG = ['#efe9df', '#e4dccd', '#d9d0bf'];

const beans = [
  [60, 70, 20], [150, 40, -30], [250, 90, 40], [330, 50, 10], [90, 170, -40], [200, 150, 25],
  [310, 190, -15], [40, 280, 30], [140, 270, -25], [250, 300, 15], [340, 320, -35], [200, 360, 35],
];

function Bag({ p, variant }) {
  const label = p.name.split(' ').slice(0, 2);
  if (variant === 1)
    return (
      <g>
        <rect width="400" height="400" fill={p.color} opacity="0.85" />
        {beans.map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x + 20} ${y + 20}) rotate(${r})`}>
            <ellipse rx="32" ry="22" fill="#3a2a22" />
            <path d="M-30 0 Q0 -10 30 0" stroke="#1d1411" strokeWidth="3" fill="none" />
          </g>
        ))}
      </g>
    );
  if (variant === 2)
    return (
      <g>
        <ellipse cx="200" cy="300" rx="130" ry="22" fill="#00000018" />
        <path d="M110 170 h170 v70 a85 70 0 0 1 -170 0 z" fill="#fff" />
        <path d="M280 190 h28 a30 30 0 0 1 0 55 h-34" fill="none" stroke="#fff" strokeWidth="14" />
        <ellipse cx="195" cy="172" rx="85" ry="14" fill={p.color} />
        <path d="M170 140 q-14 -30 0 -55 M205 140 q-14 -30 0 -55 M240 140 q-14 -30 0 -55" stroke="#6e655f" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.5" />
      </g>
    );
  // Túi trắng, dải màu chéo góc dưới, nhãn chữ nhật ở giữa (kiểu bao bì specialty)
  const clip = `bag-${p.id}`;
  // Thu nhỏ 80% và hạ xuống để chừa chỗ cho nhãn ở góc trên
  return (
    <g transform="translate(200 222) scale(0.8) translate(-200 -200)">
      <defs>
        <clipPath id={clip}><rect x="95" y="50" width="210" height="300" rx="6" /></clipPath>
      </defs>
      <ellipse cx="200" cy="356" rx="112" ry="10" fill="#00000014" />
      <g clipPath={`url(#${clip})`}>
        <rect x="95" y="50" width="210" height="300" fill="#fbfaf7" />
        <path d="M305 175 L305 350 L120 350 Z" fill={p.color} />
      </g>
      <rect x="95" y="50" width="210" height="300" rx="6" fill="none" stroke="#00000010" />
      <text x="200" y="104" textAnchor="middle" fontSize="26" letterSpacing="4" fill="#231f1e" fontFamily="Barlow Condensed, sans-serif" fontWeight="600">SOLTERRA</text>
      <text x="200" y="118" textAnchor="middle" fontSize="7" letterSpacing="2" fill="#6e655f" fontFamily="Inter, sans-serif">COFFEE ROASTERS</text>
      <rect x="148" y="140" width="104" height="112" fill="#fff" stroke="#231f1e" strokeWidth="1.2" />
      <line x1="148" y1="170" x2="252" y2="170" stroke="#231f1e" strokeWidth="0.8" />
      <line x1="148" y1="222" x2="252" y2="222" stroke="#231f1e" strokeWidth="0.8" />
      <text x="200" y="158" textAnchor="middle" fontSize="6" letterSpacing="1.5" fill="#6e655f" fontFamily="Inter, sans-serif">{p.type === 'Blend' ? 'HOUSE BLEND' : 'SINGLE ORIGIN'}</text>
      {label.map((t, i) => (
        <text key={i} x="200" y={label.length > 1 ? 190 + i * 16 : 200} textAnchor="middle" fontSize="13" letterSpacing="1.5" fill="#231f1e" fontFamily="Barlow Condensed, sans-serif" fontWeight="600">{t.toUpperCase()}</text>
      ))}
      <text x="200" y="240" textAnchor="middle" fontSize="6" letterSpacing="1" fill="#6e655f" fontFamily="Inter, sans-serif">{(p.roast || '').toUpperCase()}</text>
    </g>
  );
}

function Merch({ p, variant }) {
  const c = p.color;
  return (
    <g transform={variant === 1 ? 'translate(200 200) scale(1.25) translate(-200 -200)' : variant === 2 ? 'translate(200 200) rotate(-6) translate(-200 -200)' : 'translate(200 218) scale(0.85) translate(-200 -200)'}>
      <ellipse cx="200" cy="350" rx="110" ry="10" fill="#00000018" />
      {p.shape === 'mug' && (<>
        <rect x="120" y="140" width="150" height="190" rx="14" fill={c} />
        <path d="M270 175 h26 a34 34 0 0 1 0 90 h-26" fill="none" stroke={c} strokeWidth="16" />
        <circle cx="195" cy="235" r="14" fill="#f7f5f0" />
      </>)}
      {p.shape === 'tote' && (<>
        <path d="M150 140 v-30 a50 50 0 0 1 100 0 v30" fill="none" stroke="#6e655f" strokeWidth="9" />
        <rect x="105" y="140" width="190" height="200" rx="6" fill={c} />
        <circle cx="200" cy="235" r="20" fill="#b33a27" />
      </>)}
      {p.shape === 'dripper' && (<>
        <path d="M110 130 h180 l-50 130 h-80 z" fill={c} />
        <rect x="160" y="262" width="80" height="14" fill={c} />
        <path d="M130 330 h140 l-12 -55 h-116 z" fill="#fff" stroke="#cfc7c0" strokeWidth="3" />
      </>)}
      {p.shape === 'tee' && (
        <path d="M140 90 l-80 40 l28 55 l32 -14 v160 h160 v-160 l32 14 l28 -55 l-80 -40 q-30 28 -60 0 q-30 28 -60 0 z" fill={c} />
      )}
    </g>
  );
}

export default function ProductImage({ p, variant = 0 }) {
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label={p.name} className="pimg" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="400" fill={BG[variant % 3]} />
      {p.kind === 'merch' ? <Merch p={p} variant={variant} /> : <Bag p={p} variant={variant} />}
    </svg>
  );
}

