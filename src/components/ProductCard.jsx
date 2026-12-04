import { useState } from 'react';
import { Link } from 'react-router-dom';
import { money, unitPrice, SIZES, GRINDS, plans } from '../data.js';
import { useCart } from '../CartContext.jsx';
import ProductImage from './ProductImage.jsx';

// Thẻ sản phẩm kiểu Verve: hover hiện nút "Thêm nhanh" nhỏ; bấm vào mới mở chọn cỡ / cách xay
export default function ProductCard({ p }) {
  const { add } = useCart();
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState('250g');
  const [grind, setGrind] = useState(GRINDS[0]);
  const [done, setDone] = useState(false);
  const isCoffee = p.kind === 'coffee';
  const sub = p.subOnly ? plans[1] : null;

  const confirm = () => {
    add(p, { size, grind, sub });
    setDone(true);
    setOpen(false);
    setTimeout(() => setDone(false), 1500);
  };

  return (
    <div className="pcard" onMouseLeave={() => setOpen(false)}>
      <div className="pcard__img">
        <Link to={`/product/${p.slug}`} tabIndex={-1} aria-hidden="true">
          <ProductImage p={p} />
          <ProductImage p={p} variant={2} />
        </Link>
        {p.badge && <span className="badge">{p.badge}</span>}

        <div className={`quick ${open ? 'quick--open' : ''}`}>
          {open && isCoffee && (
            <div className="quick__opts">
              <div className="quick__row">
                <span>Cỡ</span>
                {Object.keys(SIZES).map((s) => (
                  <button key={s} className={size === s ? 'on' : ''} onClick={() => setSize(s)}>{s}</button>
                ))}
              </div>
              <div className="quick__row">
                <span>Xay</span>
                <select value={grind} onChange={(e) => setGrind(e.target.value)} aria-label="Cách xay">
                  {GRINDS.map((g) => <option key={g}>{g}</option>)}
                </select>
              </div>
            </div>
          )}
          <button
            className="quick__add"
            onClick={() => (isCoffee && !open ? setOpen(true) : confirm())}
          >
            {done ? 'Đã thêm ✓' : open ? `Thêm vào giỏ · ${money(unitPrice(p, size, sub))}` : 'Thêm nhanh'}
          </button>
        </div>
      </div>

      <Link to={`/product/${p.slug}`} className="pcard__name">{p.name}</Link>
      {isCoffee && p.notes && <p className="pcard__notes">{p.notes.join(' - ')}</p>}
      <p className="pcard__price">{money(p.price)}</p>
    </div>
  );
}
