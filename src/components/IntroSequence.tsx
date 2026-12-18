import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type IntroSequenceProps = {
  highlights: string[];
  onNavigateTo: (href: string) => void;
};

function IntroSequence({ highlights, onNavigateTo }: IntroSequenceProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const heroLayerRef = useRef<HTMLDivElement | null>(null);
  const aboutLayerRef = useRef<HTMLDivElement | null>(null);
  const orbsRef = useRef<HTMLDivElement | null>(null);
  const activeSceneRef = useRef<0 | 1>(0);
  const [activeScene, setActiveScene] = useState<0 | 1>(0);

  useEffect(() => {
    const stage = stageRef.current;
    const heroLayer = heroLayerRef.current;
    const aboutLayer = aboutLayerRef.current;
    const orbs = orbsRef.current;
    if (!stage || !heroLayer || !aboutLayer) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.set(heroLayer, { opacity: 1, y: 0, scale: 1 });
        gsap.set(aboutLayer, { opacity: 0, y: 56, scale: 0.96 });

        const tl = gsap.timeline({
          scrollTrigger: {
            id: "intro-pin",
            trigger: stage,
            start: "top top",
            end: "+=140%",
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const nextScene: 0 | 1 = self.progress >= 0.45 ? 1 : 0;
              if (nextScene !== activeSceneRef.current) {
                activeSceneRef.current = nextScene;
                setActiveScene(nextScene);
              }
            },
          },
        });

        tl.to({}, { duration: 1 }, 0);
        tl.to(
          heroLayer,
          { opacity: 0, y: -56, scale: 0.94, duration: 0.28, ease: "power2.in" },
          0.14
        );
        if (orbs) {
          tl.to(
            orbs,
            { y: -48, scale: 1.08, duration: 0.85, ease: "none" },
            0.05
          );
        }
        tl.to(
          aboutLayer,
          { opacity: 1, y: 0, scale: 1, duration: 0.34, ease: "power2.out" },
          0.46
        );

        return () => {
          ScrollTrigger.getById("intro-pin")?.kill();
        };
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    onNavigateTo(href);
  };

  return (
    <section id="home" className="intro-shell">
      <div ref={stageRef} className="intro-stage">
        <div className="intro-frame">
          <div className="intro-backdrop" aria-hidden="true">
            <div className="intro-backdrop__grid" />
            <div ref={orbsRef} className="intro-orbs">
              <span className="glass-orb glass-orb--one" />
              <span className="glass-orb glass-orb--two" />
              <span className="glass-orb glass-orb--three" />
            </div>
          </div>

          <div className="intro-layers">
            <div
              ref={heroLayerRef}
              className={`intro-layer intro-layer--hero ${
                activeScene === 0 ? "is-interactive" : ""
              }`}
            >
              <div className="container hero-stage">
                <div className="hero-stage__main">
                  <div className="space-pill">
                    <span className="space-pill__dot" aria-hidden="true" />
                    Sẵn sàng nhận cơ hội mới
                  </div>

                  <h1 className="hero-stage__title">
                    Trần Văn Hậu —
                    <br />
                    <span className="hero-stage__accent">
                      Web &amp; Blockchain
                    </span>
                    <br />
                    Developer.
                  </h1>

                  <p className="hero-stage__lede">
                    Sinh viên CNTT tại PTIT. Định hướng full-stack, quan tâm
                    blockchain và product thinking. Thích tạo ra thứ vừa gọn, vừa
                    rõ, vừa có thể ship được.
                  </p>

                  <div className="hero-stage__meta">
                    <span className="meta-chip">PTIT · Hà Nội</span>
                    <span className="meta-chip">Bắc Ninh, Việt Nam</span>
                    <span className="meta-chip">B23DCCN287</span>
                  </div>

                  <div className="hero-stage__actions">
                    <a
                      className="btn btn--glow"
                      href="#projects"
                      onClick={(e) => handleLinkClick(e, "#projects")}
                    >
                      Xem dự án
                    </a>
                    <a
                      className="btn btn--glass"
                      href="#contact"
                      onClick={(e) => handleLinkClick(e, "#contact")}
                    >
                      Liên hệ
                    </a>
                  </div>
                </div>

                <aside className="hero-stats-card">
                  <div className="hero-stats-card__head">
                    <span className="mono-label">SNAPSHOT</span>
                    <span className="hero-stats-card__pulse">ACTIVE</span>
                  </div>

                  <div className="hero-stats-grid">
                    <div className="stat-tile">
                      <span className="stat-tile__label">Học tập</span>
                      <strong className="stat-tile__value">3+ năm</strong>
                    </div>
                    <div className="stat-tile">
                      <span className="stat-tile__label">Dự án</span>
                      <strong className="stat-tile__value">6 nổi bật</strong>
                    </div>
                    <div className="stat-tile">
                      <span className="stat-tile__label">Ngôn ngữ</span>
                      <strong className="stat-tile__value">6+ ngôn ngữ</strong>
                    </div>
                    <div className="stat-tile">
                      <span className="stat-tile__label">GitHub</span>
                      <a
                        className="stat-tile__value stat-tile__link"
                        href="https://github.com/TrVHau"
                        target="_blank"
                        rel="noreferrer"
                      >
                        TrVHau ↗
                      </a>
                    </div>
                  </div>

                  <div className="stat-tile stat-tile--wide">
                    <span className="stat-tile__label">Email trực tiếp</span>
                    <a
                      className="stat-tile__value stat-tile__link"
                      href="mailto:haulg3@gmail.com"
                    >
                      haulg3@gmail.com
                    </a>
                  </div>
                </aside>
              </div>

              <button
                type="button"
                className="scroll-cue"
                onClick={() => onNavigateTo("#about")}
              >
                <span className="scroll-cue__line" aria-hidden="true" />
                <span>SCROLL TO EXPLORE</span>
              </button>
            </div>

            <div
              id="about"
              ref={aboutLayerRef}
              className={`intro-layer intro-layer--about ${
                activeScene === 1 ? "is-interactive" : ""
              }`}
            >
              <div className="container about-stage">
                <div className="about-stage__copy">
                  <div className="space-pill">GIỚI THIỆU</div>

                  <h2 className="about-stage__headline">
                    Xây sản phẩm gọn, rõ, có chiều sâu hệ thống —{" "}
                    <span>và đủ chất để ship thật.</span>
                  </h2>

                  <p className="about-stage__sub">
                    Tôi làm web theo hướng full-stack, kết hợp hệ thống backend,
                    Rust/Linux tooling và smart contract để biến ý tưởng thành
                    bản demo hoạt động thực tế.
                  </p>

                  <div className="about-stage__highlights">
                    {highlights.map((item) => (
                      <span key={item} className="highlight-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="profile-glass">
                  <div className="profile-glass__head">
                    <img
                      className="profile-glass__avatar"
                      src="https://avatars.githubusercontent.com/u/184813561?v=4"
                      alt="Trần Văn Hậu"
                    />
                    <div>
                      <div className="profile-glass__name">Trần Văn Hậu</div>
                      <div className="profile-glass__role">
                        Web Developer · Blockchain Enthusiast
                      </div>
                    </div>
                  </div>

                  <div className="profile-facts">
                    <div className="profile-fact">
                      <span className="profile-fact__key">Họ tên</span>
                      <span className="profile-fact__val">Trần Văn Hậu</span>
                    </div>
                    <div className="profile-fact">
                      <span className="profile-fact__key">Trường</span>
                      <span className="profile-fact__val">PTIT</span>
                    </div>
                    <div className="profile-fact">
                      <span className="profile-fact__key">Email</span>
                      <span className="profile-fact__val">haulg3@gmail.com</span>
                    </div>
                    <div className="profile-fact">
                      <span className="profile-fact__key">Vị trí</span>
                      <span className="profile-fact__val">
                        Bắc Ninh, Việt Nam
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="scroll-cue"
                onClick={() => onNavigateTo("#projects")}
              >
                <span className="scroll-cue__line" aria-hidden="true" />
                <span>KEEP SCROLLING</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default IntroSequence;
