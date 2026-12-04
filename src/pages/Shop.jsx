import { useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { coffees } from '../data.js';
import ProductCard from '../components/ProductCard.jsx';

const TABS = [
  ['all', 'Tất cả cà phê', () => true],
  ['new', 'Hàng mới', (p) => p.badge === 'Hàng mới'],
  ['best', 'Bán chạy', (p) => p.best],
  ['blend', 'Blend', (p) => p.type === 'Blend'],
  ['single', 'Đơn nguồn gốc', (p) => p.type === 'Đơn nguồn gốc'],
  ['decaf', 'Decaf', (p) => p.type === 'Decaf'],
];
const ROASTS = ['Tất cả', 'Rang nhạt', 'Rang vừa', 'Rang đậm'];

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const c = params.get('c') || 'all';
  const tab = TABS.find((t) => t[0] === c) || TABS[0];
  const [roast, setRoast] = useState('Tất cả');
  const [sort, setSort] = useState('default');

  let list = coffees.filter(tab[2]).filter((p) => roast === 'Tất cả' || p.roast === roast);
  if (sort === 'asc') list = [...list].sort((a, b) => a.price - b.price);
  if (sort === 'desc') list = [...list].sort((a, b) => b.price - a.price);

  return (
    <>
      <section className="collection-hero">
        <h1 className="caps">{tab[1]}</h1>
        <p>Rang tươi mỗi ngày tại xưởng Solterra, giao tận nhà trong 48 giờ.</p>
      </section>
      <section className="section">
        <div className="container">
          <div className="tabs">
            {TABS.map(([key, label]) => (
              <button key={key} className={c === key ? 'tab tab--on' : 'tab'} onClick={() => setParams(key === 'all' ? {} : { c: key })}>{label}</button>
            ))}
          </div>
          <div className="toolbar">
            <div className="filter-row">
              {ROASTS.map((r) => (
                <button key={r} className={`chip ${roast === r ? 'chip--active' : ''}`} onClick={() => setRoast(r)}>{r}</button>
              ))}
            </div>
            <label className="sort">
              <span className="muted">{list.length} sản phẩm · Sắp xếp</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="default">Nổi bật</option>
                <option value="asc">Giá tăng dần</option>
                <option value="desc">Giá giảm dần</option>
              </select>
            </label>
          </div>
          {list.length === 0 ? (
            <p className="muted">Không có loại cà phê nào phù hợp bộ lọc.</p>
          ) : (
            <div className="grid grid--4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
          )}
        </div>
      </section>
    </>
  );
}
