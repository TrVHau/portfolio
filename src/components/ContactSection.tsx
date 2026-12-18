import { FormEvent } from "react";

type ContactSectionProps = {
  submitted: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

function ContactSection({ submitted, onSubmit }: ContactSectionProps) {
  return (
    <div id="contact" className="footer-slab__contact">
      <div className="footer-slab__intro">
        <span className="band-eyebrow">● LIÊN HỆ</span>
        <h2 className="footer-slab__title">Trao đổi về dự án.</h2>
        <p className="footer-slab__lead">
          Mình ưu tiên trao đổi rõ ràng: mục tiêu, deadline, phạm vi và tiêu
          chuẩn đầu ra. Thường phản hồi trong vòng 24h.
        </p>

        <div className="contact-ledger">
          <div className="contact-ledger__row">
            <span>EMAIL</span>
            <a href="mailto:haulg3@gmail.com">haulg3@gmail.com</a>
          </div>
          <div className="contact-ledger__row">
            <span>ĐIỆN THOẠI</span>
            <a href="tel:0917576767">091 757 67 67</a>
          </div>
          <div className="contact-ledger__row">
            <span>ĐỊA ĐIỂM</span>
            <span>Bắc Ninh, Việt Nam</span>
          </div>
          <div className="contact-ledger__row">
            <span>GITHUB</span>
            <a
              href="https://github.com/TrVHau"
              target="_blank"
              rel="noreferrer"
            >
              github.com/TrVHau ↗
            </a>
          </div>
        </div>
      </div>

      <form className="shield-form" onSubmit={onSubmit}>
        <div className="shield-form__field">
          <label htmlFor="contact-name">HỌ TÊN</label>
          <input
            id="contact-name"
            type="text"
            name="name"
            placeholder="Nguyễn Văn A"
            required
          />
        </div>

        <div className="shield-form__field">
          <label htmlFor="contact-email">EMAIL</label>
          <input
            id="contact-email"
            type="email"
            name="email"
            placeholder="email@example.com"
            required
          />
        </div>

        <div className="shield-form__field">
          <label htmlFor="contact-message">TIN NHẮN</label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            placeholder="Mô tả ngắn về dự án hoặc yêu cầu của bạn..."
            required
          />
        </div>

        <button type="submit" className="button button--primary button--full">
          GỬI TIN NHẮN
        </button>

        {submitted ? (
          <p className="shield-form__status">
            ✓ Đã nhận — mình sẽ phản hồi sớm.
          </p>
        ) : null}
      </form>
    </div>
  );
}

export default ContactSection;
