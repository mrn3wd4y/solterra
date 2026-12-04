import { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section className="section">
      <div className="container narrow">
        <h1 className="page-title">Liên hệ</h1>
        <p className="muted lead">Bạn có câu hỏi về đơn hàng, loại cà phê hay hợp tác? Hãy viết cho chúng tôi qua hello@solterra.example.</p>
        {sent ? (
          <p className="thanks">Cảm ơn bạn đã nhắn. Chúng tôi sẽ phản hồi sớm.</p>
        ) : (
          <form className="form form--light" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <input required placeholder="Họ tên" />
            <input required type="email" placeholder="Email" />
            <textarea required rows="5" placeholder="Nội dung" />
            <button className="btn btn--primary" type="submit">Gửi tin nhắn</button>
          </form>
        )}
      </div>
    </section>
  );
}
