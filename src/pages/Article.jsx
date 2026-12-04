import { Link, useParams } from 'react-router-dom';
import { articles } from '../data.js';

export default function Article() {
  const a = articles.find((x) => x.slug === useParams().slug);
  if (!a) return <div className="container section"><h2>Không tìm thấy bài viết</h2><Link to="/learn" className="link">Quay lại Kiến thức</Link></div>;
  return (
    <article className="section">
      <div className="container narrow">
        <Link to="/learn" className="link">← Tất cả bài viết</Link>
        <h1 className="page-title">{a.title}</h1>
        <p className="muted">{a.date}</p>
        <div className="article__img art" style={{ background: a.color }} />
        {a.body.map((para, i) => <p key={i} className="lead">{para}</p>)}
      </div>
    </article>
  );
}
