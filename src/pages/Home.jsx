import { Link } from 'react-router-dom';
import { coffees, merch, subscriptionsList } from '../data.js';
import ProductCard from '../components/ProductCard.jsx';
import Carousel from '../components/Carousel.jsx';
import Scene from '../components/Scene.jsx';

// Khối "chữ 1 cột + carousel 2 cột" dùng chung cho các danh mục trên trang chủ
function FeaturedCollection({ title, text, cta, to, items }) {
  return (
    <section className="fc">
      <div className="fc__inner">
        <div className="fc__text">
          <h2 className="caps">{title}</h2>
          <p>{text}</p>
          <Link to={to} className="btn btn--dark">{cta}</Link>
        </div>
        <div className="fc__slider">
          <Carousel>
            {items.map((p) => <div key={p.id} className="slide"><ProductCard p={p} /></div>)}
          </Carousel>
        </div>
      </div>
    </section>
  );
}

// Khối nửa chữ, nửa ảnh
function ImageTextHero({ title, text, cta, to, scene }) {
  return (
    <section className="ith">
      <div className="ith__text">
        <h2>{title}</h2>
        <p>{text}</p>
        <Link to={to} className="btn btn--dark">{cta}</Link>
      </div>
      <div className="ith__media"><Scene name={scene} label={title} /></div>
    </section>
  );
}

export default function Home() {
  const newArrivals = coffees.filter((p) => p.badge === 'Hàng mới');
  const bestSellers = coffees.filter((p) => p.best);

  return (
    <>
      <section className="hero-img">
        <div className="hero-img__media"><Scene name="hero" label="Cà phê Solterra" /></div>
        <div className="hero-img__content">
          <div className="hero-img__box">
            <h1>Cà phê mới, đáng để khám phá</h1>
            <p>Khám phá những lô đơn nguồn gốc mới nhất. Đơn từ $100 được tặng kèm phễu pha pour-over để nâng tầm trải nghiệm cà phê của bạn.</p>
            <Link to="/shop?c=new" className="btn btn--primary">Mua ngay</Link>
          </div>
        </div>
      </section>

      <FeaturedCollection
        title="Hàng mới về"
        text="Khám phá những loại cà phê mới từ các nhà sản xuất tốt nhất trên thế giới."
        cta="Xem hàng mới"
        to="/shop?c=new"
        items={newArrivals}
      />

      <FeaturedCollection
        title="Được yêu thích nhất"
        text="Nâng tầm ly cà phê với những loại được khen ngợi nhiều nhất của chúng tôi."
        cta="Xem bán chạy"
        to="/shop?c=best"
        items={bestSellers}
      />

      <ImageTextHero
        title="Pha chút phép màu mùa lễ hội"
        text="Gặp gỡ Festive Blend. Vị cam tươi, hạt dẻ ngào đường ấm áp và chút hương thông, dành cho những khoảnh khắc đặc biệt của mùa lễ."
        cta="Mua ngay"
        to="/product/festive-blend"
        scene="holiday"
      />

      <FeaturedCollection
        title="Vật dụng thiết yếu"
        text="Những món đồ tinh tế cho nghi thức cà phê mỗi ngày."
        cta="Xem đồ Solterra"
        to="/merch"
        items={merch}
      />

      <ImageTextHero
        title="Làm bài trắc nghiệm cà phê"
        text="Loại cà phê bạn yêu thích chỉ cách vài cú nhấp chuột..."
        cta="Tìm cà phê hợp với bạn"
        to="/quiz"
        scene="quiz"
      />

      <FeaturedCollection
        title="Gói định kỳ bán chạy"
        text="Đăng ký & tiết kiệm: cách Solterra giữ cho bạn luôn có cà phê tươi."
        cta="Xem gói định kỳ"
        to="/subscriptions"
        items={subscriptionsList}
      />
    </>
  );
}
