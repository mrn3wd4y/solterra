import { useState } from 'react';
import { Link } from 'react-router-dom';

const cols = [
  { title: 'Hỗ trợ', links: [['Liên hệ', '/contact'], ['Vận chuyển & đổi trả', '/contact'], ['Tra cứu đơn hàng', '/contact'], ['Câu hỏi thường gặp', '/learn'], ['Quản lý đăng ký', '/subscriptions'], ['Thẻ quà tặng', '/merch']] },
  { title: 'Về Solterra', links: [['Tuyển dụng', '/story'], ['Câu chuyện', '/story'], ['Bán sỉ', '/wholesale'], ['Blog', '/learn'], ['Địa điểm', '/locations']] },
];

const Social = () => (
  <div className="social">
    {['Instagram', 'Facebook', 'YouTube'].map((s) => (
      <a key={s} href="#" aria-label={`Solterra trên ${s}`}>{s[0]}</a>
    ))}
  </div>
);

export default function Footer() {
  const [done, setDone] = useState(false);
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <span className="logo logo--light"><span className="logo__mark" aria-hidden="true" />SOLTERRA</span>
          <Social />
        </div>
        <div className="footer__news">
          <h3 className="caps">Nhận tin sớm nhất!</h3>
          <p>Người đăng ký được ưu tiên nhận ưu đãi đặc biệt và các lô cà phê giới hạn.</p>
          {done ? (
            <p className="thanks">Cảm ơn bạn đã đăng ký.</p>
          ) : (
            <form className="newsletter" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
              <input type="email" required placeholder="Địa chỉ email" aria-label="Email" />
              <button className="btn btn--primary">Đăng ký</button>
            </form>
          )}
        </div>
      </div>

      <div className="footer__cols">
        <div>
          <h4 className="caps">Liên hệ</h4>
          <ul>
            <li>Chat trực tuyến</li>
            <li>T2 - T6, 8:00 - 17:00</li>
            <li>hello@solterra.example</li>
            <li>0900 000 000</li>
          </ul>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="caps">{c.title}</h4>
            <ul>{c.links.map(([l, to]) => <li key={l}><Link to={to}>{l}</Link></li>)}</ul>
          </div>
        ))}
      </div>

      <div className="footer__bottom">
        <p className="caps">12 Harbor Street, TP. Hồ Chí Minh</p>
        <div className="footer__legal">
          <a href="#">Điều khoản sử dụng</a>
          <a href="#">Chính sách bảo mật</a>
          <a href="#">Hỗ trợ tiếp cận</a>
        </div>
        <p className="caps">© {new Date().getFullYear()} Solterra Coffee Roasters</p>
      </div>
    </footer>
  );
}
