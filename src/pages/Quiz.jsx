import { useState } from 'react';
import { Link } from 'react-router-dom';
import { coffees } from '../data.js';
import ProductCard from '../components/ProductCard.jsx';

const QUESTIONS = [
  { q: 'Bạn thường pha cà phê bằng gì?', a: [['Máy espresso', { Body: 1 }], ['Pha phin / pour-over', { 'Độ chua': 1 }], ['French press', { Body: 1, 'Vị ngọt': 1 }], ['Cà phê sữa', { Body: 2 }]] },
  { q: 'Bạn thích hương vị nào?', a: [['Sô-cô-la, caramel', { 'Vị ngọt': 2 }], ['Trái cây, hoa', { 'Trái cây': 2, 'Độ chua': 1 }], ['Đậm, khói', { Body: 2 }], ['Cân bằng, dễ uống', { 'Vị ngọt': 1, Body: 1 }]] },
  { q: 'Độ chua bạn chấp nhận?', a: [['Càng ít càng tốt', { 'Độ chua': -2 }], ['Vừa phải', {}], ['Thích chua sáng', { 'Độ chua': 2 }]] },
];

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState({});

  const pick = (w) => {
    const s = { ...score };
    Object.entries(w).forEach(([k, v]) => (s[k] = (s[k] || 0) + v));
    setScore(s);
    setStep(step + 1);
  };

  if (step >= QUESTIONS.length) {
    const ranked = [...coffees].sort((a, b) => {
      const f = (p) => Object.entries(score).reduce((n, [k, v]) => n + (p.profile[k] || 0) * v, 0);
      return f(b) - f(a);
    });
    return (
      <section className="section">
        <div className="container">
          <h1 className="caps page-title">Cà phê hợp với bạn</h1>
          <div className="grid grid--4">{ranked.slice(0, 4).map((p) => <ProductCard key={p.id} p={p} />)}</div>
          <p style={{ marginTop: '2rem' }}>
            <button className="btn btn--dark" onClick={() => { setStep(0); setScore({}); }}>Làm lại</button>{' '}
            <Link to="/shop" className="link">Xem tất cả cà phê →</Link>
          </p>
        </div>
      </section>
    );
  }

  const cur = QUESTIONS[step];
  return (
    <section className="section">
      <div className="container narrow center">
        <p className="eyebrow">Câu {step + 1} / {QUESTIONS.length}</p>
        <h1 className="page-title">{cur.q}</h1>
        <div className="quiz__opts">
          {cur.a.map(([label, w]) => (
            <button key={label} className="plan" onClick={() => pick(w)}><strong>{label}</strong></button>
          ))}
        </div>
      </div>
    </section>
  );
}
