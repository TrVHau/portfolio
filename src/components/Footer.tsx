import { FormEvent } from "react";
import BrandMark from "./BrandMark";
import ContactSection from "./ContactSection";
import HalftoneCanvas from "./HalftoneCanvas";

type FooterProps = {
  submitted: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onNavigateTo: (href: string) => void;
};

function Footer({ submitted, onSubmit, onNavigateTo }: FooterProps) {
  const handleNav = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    onNavigateTo(href);
  };

  return (
    <footer className="footer-band">
      <div className="footer-band__fade" aria-hidden="true" />
      <HalftoneCanvas variant="footer" />

      <div className="footer-slab">
        <div className="footer-slab__rule" aria-hidden="true" />

        <ContactSection submitted={submitted} onSubmit={onSubmit} />

        <div className="footer-legal">
          <div className="footer-legal__top">
            <div className="footer-legal__brand">
              <BrandMark size={22} />
              <span>Trần Văn Hậu</span>
            </div>

            <div className="footer-legal__links">
              <a href="#home" onClick={(e) => handleNav(e, "#home")}>
                TRANG CHỦ
              </a>
              <a href="#about" onClick={(e) => handleNav(e, "#about")}>
                GIỚI THIỆU
              </a>
              <a href="#projects" onClick={(e) => handleNav(e, "#projects")}>
                DỰ ÁN
              </a>
              <a href="#skills" onClick={(e) => handleNav(e, "#skills")}>
                KỸ NĂNG
              </a>
              <a
                href="https://github.com/TrVHau"
                target="_blank"
                rel="noreferrer"
              >
                GITHUB ↗
              </a>
              <button
                type="button"
                className="footer-legal__up"
                onClick={() => onNavigateTo("#home")}
              >
                ↑ LÊN ĐẦU TRANG
              </button>
            </div>
          </div>

          <div className="footer-legal__bottom">
            <span>© 2026 TRẦN VĂN HẬU · SINH VIÊN PTIT - B23DCCN287</span>
            <span>WEB &amp; BLOCKCHAIN DEVELOPER</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
