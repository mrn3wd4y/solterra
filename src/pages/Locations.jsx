import { stores } from '../data.js';

export default function Locations() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="page-title">Địa điểm</h1>
        <div className="grid">
          {stores.map((s) => (
            <div key={s.name} className="card"><div className="card__body">
              <h3>{s.name}</h3>
              <p>{s.address}</p>
              <p className="muted">{s.hours}</p>
              <p className="muted">{s.note}</p>
            </div></div>
          ))}
        </div>
      </div>
    </section>
  );
}
