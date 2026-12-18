import HalftoneCanvas from "./HalftoneCanvas";

type HeroSectionProps = {
  stackMarquee: string[];
  onNavigateTo: (href: string) => void;
};

function HeroSection({ stackMarquee, onNavigateTo }: HeroSectionProps) {
  const handleNav = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    onNavigateTo(href);
  };

  return (
    <section id="home" className="hero-band">
      <HalftoneCanvas variant="hero" />
      <div className="hero-band__fade" aria-hidden="true" />

      <div className="hero-slab">
        <div className="hero-slab__rule" aria-hidden="true" />

        <div className="hero-slab__body">
          <div className="hero-slab__meta">
            <span className="status-dot" aria-hidden="true" />
            <span>AVAILABLE FOR OPPORTUNITIES · PTIT B23DCCN287</span>
          </div>

          <h1 className="hero-slab__title">
            Trần Văn Hậu — Web &amp; Blockchain Developer.
          </h1>

          <p className="hero-slab__lead">
            Sinh viên CNTT tại PTIT. Định hướng full-stack, quan tâm blockchain,
            hệ thống Linux/Rust và product thinking — tập trung xây sản phẩm vừa
            gọn, vừa rõ, vừa có thể ship được.
          </p>

          <div className="hero-slab__cta-row">
            <div className="hero-slab__buttons">
              <a
                href="#projects"
                className="button button--primary"
                onClick={(e) => handleNav(e, "#projects")}
              >
                XEM DỰ ÁN
              </a>
              <a
                href="#contact"
                className="button button--outline"
                onClick={(e) => handleNav(e, "#contact")}
              >
                LIÊN HỆ
              </a>
            </div>

            <div className="hero-slab__stats">
              <span>3+ NĂM HỌC TẬP</span>
              <span aria-hidden="true">·</span>
              <span>6 DỰ ÁN NỔI BẬT</span>
              <span aria-hidden="true">·</span>
              <span>BẮC NINH / HÀ NỘI</span>
            </div>
          </div>
        </div>

        <div className="hero-marquee">
          <span className="hero-marquee__label">STACK &amp; HỆ SINH THÁI</span>
          <div className="hero-marquee__viewport">
            <div className="hero-marquee__track">
              {stackMarquee.map((item) => (
                <span key={`a-${item}`} className="hero-marquee__item">
                  {item}
                </span>
              ))}
              {stackMarquee.map((item) => (
                <span
                  key={`b-${item}`}
                  className="hero-marquee__item"
                  aria-hidden="true"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
