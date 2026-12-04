import { useEffect, useRef, useState } from 'react';

export default function Carousel({ children }) {
  const ref = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = () => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  };
  useEffect(update, [children]);

  const scroll = (dir) => {
    const el = ref.current;
    const slide = el.firstElementChild;
    const step = slide ? slide.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <div className="carousel">
      <div className="carousel__track" ref={ref} onScroll={update}>{children}</div>
      <div className="carousel__nav">
        <button className="carousel__btn" onClick={() => scroll(-1)} disabled={edge.start} aria-label="Trước">←</button>
        <button className="carousel__btn" onClick={() => scroll(1)} disabled={edge.end} aria-label="Sau">→</button>
      </div>
    </div>
  );
}
