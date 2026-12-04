import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { products, plans, money, unitPrice, SIZES, GRINDS, SUB_DISCOUNT, ROAST_LEVEL, GRIND_GUIDE, brewRecipes, SUB_PERKS } from '../data.js';
import { useCart } from '../CartContext.jsx';
import ProductImage from '../components/ProductImage.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Carousel from '../components/Carousel.jsx';

const VIEWS = [0, 1, 2];

// Thanh mức rang 1-10, kiểu Verve
function RoastGauge({ roast }) {
  const level = ROAST_LEVEL[roast] ?? 5;
  return (
    <div className="side-block">
      <h4 className="caps">Mức rang</h4>
      <div className="gauge" aria-label={`${roast}, mức ${level}/10`}>
        {Array.from({ length: 10 }, (_, i) => <i key={i} className={i < level ? 'on' : ''} />)}
      </div>
      <div className="gauge__labels"><span>Nhạt</span><span>Đậm</span></div>
      <p className="side-block__value">{roast}</p>
    </div>
  );
}

function Origins({ region }) {
  const parts = region.split('&').map((s) => s.trim());
  return (
    <div className="side-block">
      <h4 className="caps">Nguồn gốc</h4>
      <ul className="origins">{parts.map((o) => <li key={o}><span className="pin" />{o}</li>)}</ul>
    </div>
  );
}

function Gallery({ p }) {
  const [i, setI] = useState(0);
  const go = (d) => setI((x) => (x + d + VIEWS.length) % VIEWS.length);
  return (
    <div className="pgallery">
      <div className="pgallery__main">
        {p.badge && <span className="badge">{p.badge}</span>}
        <ProductImage p={p} variant={VIEWS[i]} />
        <button className="pgallery__arrow pgallery__arrow--l" onClick={() => go(-1)} aria-label="Ảnh trước">←</button>
        <button className="pgallery__arrow pgallery__arrow--r" onClick={() => go(1)} aria-label="Ảnh sau">→</button>
        <span className="pgallery__count">{i + 1} / {VIEWS.length}</span>
      </div>
      <div className="pgallery__dots">
        {VIEWS.map((v, k) => (
          <button key={v} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Ảnh ${k + 1}`} />
        ))}
      </div>
    </div>
  );
}

function GrindModal({ onClose }) {
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [onClose]);
  return (
    <div className="modal" onClick={onClose}>
      <div className="modal__box" role="dialog" aria-modal="true" aria-label="Chọn cách xay" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Đóng">✕</button>
        <h3 className="caps">Chọn cách xay</h3>
        <p className="muted">Gợi ý của chúng tôi để pha một ly hoàn hảo.</p>
        <ul className="grind-list">
          {GRIND_GUIDE.map(([m, g]) => <li key={m}><span>{m}</span><strong>{g}</strong></li>)}
        </ul>
      </div>
    </div>
  );
}

function BuyBox({ p }) {
  const { add } = useCart();
  const isCoffee = p.kind === 'coffee';
  const [size, setSize] = useState('250g');
  const [grind, setGrind] = useState(GRINDS[0]);
  const [mode, setMode] = useState(p.subOnly ? 'sub' : 'once');
  const [planId, setPlanId] = useState(plans[1].id);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [modal, setModal] = useState(false);

  const plan = plans.find((x) => x.id === planId);
  const sub = isCoffee && mode === 'sub' ? plan : null;
  const price = unitPrice(p, size, sub);

  const onAdd = () => {
    add(p, { size, grind, sub, qty });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="buybox">
      <h1 className="pdp__title">{p.name}</h1>
      {isCoffee && <p className="pdp__type caps">{p.type}</p>}
      <div className="stars" aria-label="4.8 trên 5 sao">★★★★★ <span>4.8 · 128 đánh giá</span></div>
      <p className="pdp__price">{money(price)}</p>

      {isCoffee && (
        <>
          <div className="opt">
            <div className="opt__label caps">Kích cỡ</div>
            <div className="seg">
              {Object.keys(SIZES).map((s) => (
                <button key={s} className={size === s ? 'on' : ''} onClick={() => setSize(s)}>{s}</button>
              ))}
            </div>
          </div>

          <div className="opt">
            <div className="opt__label caps">
              Cách xay
              <button className="opt__help" onClick={() => setModal(true)}>Khác nhau thế nào?</button>
            </div>
            <select value={grind} onChange={(e) => setGrind(e.target.value)} aria-label="Cách xay">
              {GRINDS.map((g) => <option key={g}>{g}</option>)}
            </select>
          </div>

          <div className="opt">
            <div className="opt__label caps">Hình thức mua</div>
            {!p.subOnly && (
              <label className={`radio ${mode === 'once' ? 'radio--on' : ''}`}>
                <input type="radio" name="mode" checked={mode === 'once'} onChange={() => setMode('once')} />
                <span>Mua một lần</span>
                <strong>{money(unitPrice(p, size))}</strong>
              </label>
            )}
            <label className={`radio ${mode === 'sub' ? 'radio--on' : ''}`}>
              <input type="radio" name="mode" checked={mode === 'sub'} onChange={() => setMode('sub')} />
              <span>Đăng ký định kỳ <em className="save">-{SUB_DISCOUNT}%</em></span>
              <strong>{money(unitPrice(p, size, plans[0]))}</strong>
            </label>
            {mode === 'sub' && (
              <select value={planId} onChange={(e) => setPlanId(e.target.value)} aria-label="Tần suất giao">
                {plans.map((x) => <option key={x.id} value={x.id}>Giao {x.name.toLowerCase()}</option>)}
              </select>
            )}
          </div>
        </>
      )}

      <div className="opt">
        <div className="opt__label caps">Số lượng</div>
        <div className="qty qty--box">
          <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Giảm số lượng">−</button>
          <span>{qty}</span>
          <button onClick={() => setQty(qty + 1)} aria-label="Tăng số lượng">+</button>
        </div>
      </div>

      <button className="btn btn--primary btn--full" onClick={onAdd}>
        {added ? 'Đã thêm vào giỏ ✓' : `Thêm vào giỏ · ${money(price * qty)}`}
      </button>
      <p className="muted small buybox__note">Rang tươi theo đơn, giao trong 48 giờ. Miễn phí vận chuyển từ $35.</p>

      {modal && <GrindModal onClose={() => setModal(false)} />}
    </div>
  );
}

function Calculator() {
  const [cups, setCups] = useState(2);
  const perWeek = cups * 18 * 7; // ~18g mỗi ly
  const advice =
    perWeek <= 250 ? 'Một túi 250g mỗi tuần'
      : perWeek <= 500 ? 'Một túi 250g mỗi 3 - 4 ngày, hoặc 1kg mỗi hai tuần'
      : 'Một túi 1kg mỗi tuần';
  return (
    <section className="calc">
      <div className="calc__inner">
        <div>
          <p className="eyebrow">Máy tính cà phê</p>
          <h2 className="caps">Tôi cần bao nhiêu cà phê?</h2>
          <p>Kéo thanh trượt theo số ly cả nhà uống mỗi ngày, chúng tôi sẽ tính lượng cà phê phù hợp. Đơn giản vậy thôi.</p>
        </div>
        <div className="calc__box">
          <label htmlFor="cups" className="caps">{cups} ly mỗi ngày</label>
          <input id="cups" type="range" min="1" max="10" value={cups} onChange={(e) => setCups(+e.target.value)} />
          <div className="calc__result">
            <strong>{perWeek}g</strong><span>mỗi tuần</span>
          </div>
          <p>Gợi ý: <b>{advice}</b>.</p>
          <Link to="/subscriptions" className="btn btn--dark">Thiết lập đăng ký</Link>
        </div>
      </div>
    </section>
  );
}

export default function Product() {
  const { slug } = useParams();
  const p = products.find((x) => x.slug === slug);

  useEffect(() => { if (p) document.title = `${p.name} | Solterra Coffee`; }, [p]);

  if (!p)
    return (
      <div className="container section">
        <h2>Không tìm thấy sản phẩm</h2>
        <Link to="/shop" className="link">Quay lại cửa hàng</Link>
      </div>
    );

  const isCoffee = p.kind === 'coffee';
  const related = products.filter((x) => x.kind === p.kind && x.id !== p.id && !x.subOnly);

  return (
    <>
      <div className="crumbs container">
        <Link to="/">Trang chủ</Link> / <Link to={isCoffee ? '/shop' : '/merch'}>{isCoffee ? 'Cà phê' : 'Đồ Solterra'}</Link> / <span>{p.name}</span>
      </div>

      {/* key={p.id}: reset lựa chọn khi chuyển sang sản phẩm khác */}
      <section className={`pdp3 ${isCoffee ? '' : 'pdp3--merch'}`} key={p.id}>
        {isCoffee && (
          <aside className="pdp3__side">
            <RoastGauge roast={p.roast} />
            <Origins region={p.origin['Vùng']} />
          </aside>
        )}
        <div className="pdp3__media"><Gallery p={p} /></div>
        <div className="pdp3__form"><BuyBox p={p} /></div>
      </section>

      <section className="behind">
        <div className="behind__inner">
          <h2 className="caps">{isCoffee ? 'Phía sau tách cà phê' : 'Chi tiết sản phẩm'}</h2>
          <div>
            <p className="behind__desc">{p.desc}</p>
            {isCoffee && (
              <>
                <div className="flavor">
                  {p.notes.map((n) => <span key={n}>{n}</span>)}
                </div>
                <dl className="specs">
                  {Object.entries(p.origin).map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
                </dl>
                <div className="meters">
                  {Object.entries(p.profile).map(([k, v]) => (
                    <div key={k} className="meter">
                      <span>{k}</span>
                      <div className="meter__bar"><i style={{ width: `${v * 20}%` }} /></div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {isCoffee && (
        <section className="perks">
          <div className="perks__inner">
            <div>
              <p className="eyebrow">Quyền lợi đăng ký</p>
              <h2 className="caps">Gói cà phê định kỳ tốt nhất</h2>
              <p>Gói định kỳ Solterra mang đến trải nghiệm tiện lợi và cá nhân hóa, giúp bạn khám phá những loại cà phê đặc sắc từ khắp thế giới, đồng thời ủng hộ cách làm cà phê bền vững.</p>
            </div>
            <ul className="perks__list">
              {SUB_PERKS.map((t) => <li key={t} className="caps">{t}</li>)}
            </ul>
          </div>
        </section>
      )}

      {isCoffee && (
        <section className="brew">
          <div className="brew__inner">
            <h2 className="caps">Gợi ý pha</h2>
            <p className="brew__lead">Mọi loại cà phê của chúng tôi đều có thể pha theo nhiều cách. Đây là những công thức chúng tôi thích nhất để làm nổi bật {p.name}.</p>
            <div className="brew__grid">
              {brewRecipes.map((r) => (
                <div key={r.method} className="recipe">
                  <h3 className="caps">{r.method}</h3>
                  <dl>
                    {Object.entries(r.spec).map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {isCoffee && <Calculator />}

      <section className="section">
        <div className="container">
          <h2 className="h-sm caps">Có thể bạn cũng thích</h2>
          <Carousel>{related.map((r) => <div key={r.id} className="slide slide--4"><ProductCard p={r} /></div>)}</Carousel>
        </div>
      </section>
    </>
  );
}
