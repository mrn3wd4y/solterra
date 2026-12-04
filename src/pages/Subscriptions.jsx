import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { plans, coffees, money, unitPrice } from '../data.js';
import { useCart } from '../CartContext.jsx';
import ProductImage from '../components/ProductImage.jsx';

export default function Subscriptions() {
  const [plan, setPlan] = useState(plans[1].id);
  const [pid, setPid] = useState(coffees[0].id);
  const { add } = useCart();
  const nav = useNavigate();
  const chosen = plans.find((p) => p.id === plan);
  const product = coffees.find((p) => p.id === pid);

  const subscribe = () => {
    add(product, { size: '250g', sub: chosen });
    nav('/cart');
  };

  return (
    <section className="section">
      <div className="container split">
        <div className="split__art"><ProductImage p={product} /></div>
        <div>
          <h1 className="page-title">Đăng ký định kỳ</h1>
          <p className="lead muted">Cà phê tươi theo lịch của bạn. Tiết kiệm 10%, bỏ qua, tạm dừng hoặc hủy bất cứ lúc nào.</p>
          <h3>1. Chọn cà phê</h3>
          <div className="filter-row">
            {coffees.map((p) => (
              <button key={p.id} className={`chip ${pid === p.id ? 'chip--active' : ''}`} onClick={() => setPid(p.id)}>{p.name}</button>
            ))}
          </div>
          <h3>2. Chọn tần suất</h3>
          <div className="plans">
            {plans.map((p) => (
              <button key={p.id} className={`plan ${plan === p.id ? 'plan--active' : ''}`} onClick={() => setPlan(p.id)}>
                <strong>{p.name}</strong>
                <span className="muted">{p.desc}</span>
              </button>
            ))}
          </div>
          <p className="price">{money(unitPrice(product, '250g', chosen))} <span className="muted">mỗi túi 250g</span></p>
          <button className="btn btn--primary" onClick={subscribe}>Đăng ký</button>
        </div>
      </div>
    </section>
  );
}
