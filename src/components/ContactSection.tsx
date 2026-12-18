import { FormEvent } from "react";
import SectionHeader from "./SectionHeader";

type ContactSectionProps = {
  submitted: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

function ContactSection({ submitted, onSubmit }: ContactSectionProps) {
  return (
    <section id="contact" className="light-section light-section--contact">
      <div className="container">
        <SectionHeader
          pill="LIÊN HỆ"
          title="Cần một người làm web thực chiến?"
          description="Mình ưu tiên trao đổi rõ ràng: mục tiêu, deadline, phạm vi và tiêu chuẩn đầu ra."
          theme="light"
        />

        <div className="contact-grid">
          <div className="contact-panel">
            <div className="contact-info">
              <div className="contact-row">
                <span className="contact-row__key">Email</span>
                <a
                  className="contact-row__val"
                  href="mailto:haulg3@gmail.com"
                >
                  haulg3@gmail.com
                </a>
              </div>
              <div className="contact-row">
                <span className="contact-row__key">Điện thoại</span>
                <a className="contact-row__val" href="tel:0917576767">
                  091 757 67 67
                </a>
              </div>
              <div className="contact-row">
                <span className="contact-row__key">Địa điểm</span>
                <span className="contact-row__val">Bắc Ninh, VN</span>
              </div>
              <div className="contact-row">
                <span className="contact-row__key">GitHub</span>
                <a
                  className="contact-row__val"
                  href="https://github.com/TrVHau"
                  target="_blank"
                  rel="noreferrer"
                >
                  github.com/TrVHau ↗
                </a>
              </div>
            </div>

            <p className="contact-note">
              Mình thường phản hồi trong vòng 24h. Ưu tiên email hoặc liên hệ
              qua form bên cạnh.
            </p>
          </div>

          <form className="contact-form" onSubmit={onSubmit}>
            <div className="form-field">
              <label className="form-label" htmlFor="contact-name">
                Họ tên
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Nguyễn Văn A"
                required
              />
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="contact-email">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="email@example.com"
                required
              />
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="contact-message">
                Tin nhắn
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Mô tả ngắn về dự án hoặc yêu cầu của bạn..."
                required
              />
            </div>
            <button type="submit" className="btn btn--light-primary">
              Gửi tin nhắn
            </button>
            {submitted ? (
              <p className="form-status">✓ Đã nhận — mình sẽ phản hồi sớm.</p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
