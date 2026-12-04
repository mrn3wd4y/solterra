import { merch } from '../data.js';
import ProductCard from '../components/ProductCard.jsx';

export default function Merch() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="page-title">Đồ Solterra</h1>
        <p className="muted lead">Những món đồ tinh gọn cho nghi thức cà phê mỗi ngày.</p>
        <div className="grid grid--4">{merch.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </div>
    </section>
  );
}
