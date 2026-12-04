import { useState } from 'react';

const perks = [
  ['Rang tươi theo đơn', 'Giao trong vòng 48 giờ sau khi rang.'],
  ['Hỗ trợ thiết bị', 'Tư vấn và bảo trì máy xay, máy espresso.'],
  ['Đào tạo barista', 'Tại quán của bạn hoặc tại xưởng rang, cho cả đội ngũ.'],
  ['Số lượng linh hoạt', 'Từ 5 kg mỗi tháng đến cả pallet cà phê nhân xanh.'],
];

export default function Wholesale() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <section className="section">
        <div className="container">
          <h1 className="page-title">Bán sỉ</h1>
          <p className="lead muted">Hợp tác cùng Solterra để phục vụ khách hàng những ly cà phê tuyệt vời.</p>
          <div className="grid grid--3">
            {perks.map(([t, d]) => (
              <div key={t} className="info"><h3>{t}</h3><p className="muted">{d}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--dark">
        <div className="container wholesale">
          <div>
            <p className="eyebrow">Bắt đầu</p>
            <h2>Yêu cầu báo giá</h2>
            <p>Cho chúng tôi biết về doanh nghiệp của bạn, chúng tôi sẽ phản hồi trong vòng một ngày làm việc.</p>
          </div>
          {sent ? (
            <p className="thanks">Cảm ơn bạn! Chúng tôi sẽ liên hệ sớm.</p>
          ) : (
            <form className="form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <input required placeholder="Tên doanh nghiệp" />
              <input required type="email" placeholder="Email" />
              <input placeholder="Sản lượng dự kiến mỗi tháng (kg)" />
              <textarea rows="3" placeholder="Bạn đang cần gì?" />
              <button className="btn btn--primary" type="submit">YÊU CẦU BÁO GIÁ</button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
