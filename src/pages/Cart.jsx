import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../CartContext.jsx';
import { money } from '../data.js';
import ProductImage from '../components/ProductImage.jsx';

export default function Cart() {
  const { items, setQty, total, clear } = useCart();
  const [checkout, setCheckout] = useState(false);
  const [done, setDone] = useState(false);

  if (done)
    return (
      <div className="container section center">
        <h2>Cảm ơn bạn đã đặt hàng</h2>
        <p className="lead">Đây là bước thanh toán thử nghiệm, chưa thu tiền thật.</p>
        <Link to="/shop" className="btn btn--primary">Tiếp tục mua sắm</Link>
      </div>
    );

  if (items.length === 0)
    return (
      <div className="container section center">
        <h2>Giỏ hàng đang trống</h2>
        <Link to="/shop" className="btn btn--primary">Mua cà phê</Link>
      </div>
    );

  const shipping = total >= 35 ? 0 : 5;
  const submit = (e) => { e.preventDefault(); clear(); setCheckout(false); setDone(true); };

  return (
    <section className="section">
      <div className="container cart-layout">
        <div>
          <h1 className="page-title">Giỏ hàng</h1>
          {items.map((i) => (
            <div key={i.key} className="cart-row">
              <div className="cart-row__img"><ProductImage p={i.product} /></div>
              <div className="cart-row__info">
                <Link to={`/product/${i.slug}`}><strong>{i.name}</strong></Link>
                {i.variant && <span className="muted">{i.variant}</span>}
                <span className="muted">{money(i.price)}</span>
              </div>
              <div className="qty">
                <button onClick={() => setQty(i.key, i.qty - 1)} aria-label="Giảm">−</button>
                <span>{i.qty}</span>
                <button onClick={() => setQty(i.key, i.qty + 1)} aria-label="Tăng">+</button>
              </div>
              <strong>{money(i.price * i.qty)}</strong>
            </div>
          ))}
        </div>
        <aside className="summary">
          <h3>Tóm tắt đơn hàng</h3>
          <p><span>Tạm tính</span><span>{money(total)}</span></p>
          <p><span>Phí vận chuyển</span><span>{shipping ? money(shipping) : 'Miễn phí'}</span></p>
          <p className="summary__total"><span>Tổng cộng</span><span>{money(total + shipping)}</span></p>
          <p className="muted">Miễn phí vận chuyển cho đơn từ $40.</p>
          {checkout ? (
            <form className="form" onSubmit={submit}>
              <input required placeholder="Họ và tên" />
              <input required type="email" placeholder="Email" />
              <input required placeholder="Địa chỉ giao hàng" />
              <button className="btn btn--primary" type="submit">Đặt hàng</button>
            </form>
          ) : (
            <button className="btn btn--primary" onClick={() => setCheckout(true)}>Thanh toán</button>
          )}
        </aside>
      </div>
    </section>
  );
}

