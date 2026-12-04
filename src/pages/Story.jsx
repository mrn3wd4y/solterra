import { coffees } from '../data.js';
import ProductImage from '../components/ProductImage.jsx';

const values = [
  ['Direct trade', 'Chúng tôi trả cho nông dân cao hơn giá thị trường và đến thăm mọi nhà sản xuất mình mua hàng.'],
  ['Rang mỗi tuần', 'Mẻ nhỏ, rang theo đơn, giao trong vòng 48 giờ.'],
  ['Giá minh bạch', 'Mỗi lô đều ghi rõ nông dân nhận được bao nhiêu trên mỗi kilogram.'],
];

export default function Story() {
  return (
    <>
      <section className="section">
        <div className="container split">
          <div>
            <h1 className="page-title">Câu chuyện của chúng tôi</h1>
            <p className="lead">Solterra bắt đầu từ một ý tưởng đơn giản: tách cà phê nên có hương vị của vùng đất và con người làm ra nó.</p>
            <p className="muted">Chúng tôi khởi đầu với một bàn rang nhỏ và một chiếc máy espresso. Ngày nay, chúng tôi rang mỗi tuần cho gia đình, quán cà phê và nhà hàng, luôn làm việc với những nhà sản xuất mà chúng tôi biết tên. Mẻ rang được giữ nhỏ để mỗi túi đến tay bạn đều tươi.</p>
          </div>
          <div className="split__art"><ProductImage p={coffees[2]} variant={1} /></div>
        </div>
      </section>
      <section className="section section--cream">
        <div className="container">
          <h2>Chúng tôi tin vào</h2>
          <div className="grid grid--3">
            {values.map(([t, d]) => (
              <div key={t} className="info"><h3>{t}</h3><p className="muted">{d}</p></div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
