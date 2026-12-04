import { Link } from 'react-router-dom';
import { articles } from '../data.js';

export default function Learn() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="page-title">Kiến thức</h1>
        <div className="grid">
          {articles.map((a) => (
            <Link key={a.slug} to={`/learn/${a.slug}`} className="card">
              <div className="card__img art" style={{ background: a.color }} />
              <div className="card__body">
                <p className="muted">{a.date}</p>
                <h3>{a.title}</h3>
                <p className="muted">{a.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
