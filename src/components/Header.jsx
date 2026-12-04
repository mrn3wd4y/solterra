import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { menu, announcements } from '../data.js';
import { useCart } from '../CartContext.jsx';

function Announce() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % announcements.length), 4000);
    return () => clearInterval(t);
  }, []);
  const a = announcements[i];
  return (
    <div className="announce">
      <Link key={i} to={a.to} className="announce__msg">{a.text}</Link>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const close = () => setOpen(false);

  return (
    <>
      <Announce />
      <header className="header">
        <div className="header__inner">
          <button className="burger" aria-label="Mở menu" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>

          <Link to="/" className="logo" onClick={close}>
            <span className="logo__mark" aria-hidden="true" />
            SOLTERRA
          </Link>

          <nav className={`nav ${open ? 'nav--open' : ''}`}>
            {menu.map((m) => (
              <div key={m.label} className={`nav__item ${m.children ? 'has-drop' : ''}`}>
                <NavLink to={m.to} onClick={close}>{m.label}</NavLink>
                {m.children && (
                  <div className="drop">
                    {m.children.map((c) => (
                      <Link key={c.label} to={c.to} onClick={close}>{c.label}</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="header__actions">
            <button className="icon-btn" aria-label="Tìm kiếm">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
            </button>
            <Link to="/contact" className="btn btn--primary btn--sm hide-sm">Liên hệ</Link>
            <Link to="/cart" className="cart-link" aria-label="Giỏ hàng">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6a3 3 0 016 0v2" /></svg>
              {count > 0 && <span className="cart-count">{count}</span>}
            </Link>
          </div>
        </div>
      </header>
      <div className="quicklinks">
        <Link to="/locations">Đặt trước tại quán</Link>
        <Link to="/product/pour-over-dripper">Mua phễu pha</Link>
      </div>
    </>
  );
}
