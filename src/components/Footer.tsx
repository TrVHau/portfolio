type FooterProps = {
  onNavigateTo: (href: string) => void;
};

function Footer({ onNavigateTo }: FooterProps) {
  const handleNav = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    onNavigateTo(href);
  };

  return (
    <footer className="footer-card">
      <div className="container footer-card__inner">
        <div className="footer-card__top">
          <div>
            <div className="footer-brand">
              <span className="brand__mark">TVH</span>
              <span className="footer-brand__name">Trần Văn Hậu</span>
            </div>
            <p className="footer-brand__sub">
              Web &amp; Blockchain Developer · Sinh viên PTIT - B23DCCN287
            </p>
          </div>

          <div className="footer-links">
            <a href="#home" onClick={(e) => handleNav(e, "#home")}>
              Trang chủ
            </a>
            <a href="#projects" onClick={(e) => handleNav(e, "#projects")}>
              Dự án
            </a>
            <a href="#skills" onClick={(e) => handleNav(e, "#skills")}>
              Kỹ năng
            </a>
            <a href="#achievements" onClick={(e) => handleNav(e, "#achievements")}>
              Thành tựu
            </a>
            <a
              href="https://github.com/TrVHau"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <div className="footer-card__bottom">
          <span className="footer__copy">© 2026 Trần Văn Hậu</span>
          <button
            type="button"
            className="footer__up"
            onClick={() => onNavigateTo("#home")}
          >
            ↑ Lên đầu trang
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
