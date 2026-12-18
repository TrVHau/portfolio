import { CSSProperties, useEffect, useMemo, useRef, useState } from "react";
import type { Project } from "../data/portfolio";
import OrbitalCanvas from "./OrbitalCanvas";

type ProjectsSectionProps = {
  projects: Project[];
  onScrollToY: (y: number) => void;
};

function ProjectsSection({ projects, onScrollToY }: ProjectsSectionProps) {
  const trackRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const accents = useMemo(
    () => projects.map((project) => project.accentRgb),
    [projects]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const mqDesktop = window.matchMedia("(min-width: 900px)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let raf = 0;

    const updateFromScroll = () => {
      raf = 0;
      if (!mqDesktop.matches || mqReduced.matches) return;

      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const progressed = Math.min(1, Math.max(0, -rect.top / scrollable));

      progressRef.current = progressed;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progressed.toFixed(
          4
        )})`;
      }

      const nextIndex = Math.min(
        projects.length - 1,
        Math.max(0, Math.floor(progressed * projects.length))
      );
      setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
    };

    const onScroll = () => {
      if (!raf) {
        raf = requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [projects.length]);

  const handleSelectProject = (idx: number) => {
    setActiveIndex(idx);
    const track = trackRef.current;
    const isDesktop = window.matchMedia(
      "(min-width: 900px) and (prefers-reduced-motion: no-preference)"
    ).matches;

    if (!track || !isDesktop) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(0, track.offsetHeight - window.innerHeight);
    const targetRatio =
      idx === 0
        ? 0.02
        : idx === projects.length - 1
        ? 0.96
        : (idx + 0.5) / projects.length;
    onScrollToY(top + scrollable * targetRatio);
  };

  const current = projects[activeIndex] ?? projects[0];
  const stageStyle = {
    "--orbital-accent": current?.accent ?? "#c4ffff",
  } as CSSProperties;

  return (
    <section
      id="projects"
      ref={trackRef}
      className="orbital-track"
      style={stageStyle}
    >
      <div className="orbital-sticky">
        <OrbitalCanvas progressRef={progressRef} accents={accents} />

        <div className="container orbital-inner">
          <div>
            <div className="orbital-rule" aria-hidden="true" />

            <div className="orbital-hud">
              <div>
                <span className="band-eyebrow">● 06 DỰ ÁN NỔI BẬT</span>
                <h2 className="band-title">Dự án thực chiến.</h2>
              </div>

              <div className="orbital-hud__right">
                <span className="orbital-counter">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(projects.length).padStart(2, "0")}
                </span>

                <div
                  className="orbital-tabs"
                  role="tablist"
                  aria-label="Chọn dự án nổi bật"
                >
                  {projects.map((project, idx) => (
                    <button
                      key={project.name}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      className={`orbital-tab ${
                        idx === activeIndex ? "is-active" : ""
                      }`}
                      style={
                        { "--tab-accent": project.accent } as CSSProperties
                      }
                      onClick={() => handleSelectProject(idx)}
                    >
                      <span>{String(idx + 1).padStart(2, "0")}</span>
                      <span className="orbital-tab__name">{project.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="orbital-stage">
            {projects.map((project, idx) => {
              const isActive = idx === activeIndex;
              const slideStyle = {
                "--slide-accent": project.accent,
              } as CSSProperties;

              return (
                <article
                  key={project.name}
                  className={`orbital-slide ${isActive ? "is-active" : ""}`}
                  style={slideStyle}
                >
                  <div className="orbital-slide__copy">
                    <div className="orbital-slide__meta">
                      <span className="orbital-slide__num">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="orbital-slide__cat">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="orbital-slide__title">{project.name}</h3>
                    <p className="orbital-slide__desc">{project.description}</p>

                    <div className="orbital-slide__tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="mono-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="orbital-slide__actions">
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                        className="button button--primary"
                      >
                        XEM TRÊN GITHUB ↗
                      </a>
                    </div>
                  </div>

                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="orbital-frame"
                    aria-label={`Mở ${project.name} trên GitHub`}
                  >
                    <div className="orbital-frame__bar">
                      <span>
                        {String(idx + 1).padStart(2, "0")} ·{" "}
                        {project.name.toUpperCase()}
                      </span>
                      <span>PUBLIC REPO ↗</span>
                    </div>
                    <img
                      src={project.image}
                      alt={project.name}
                      decoding="async"
                    />
                  </a>
                </article>
              );
            })}
          </div>

          <div className="orbital-foot">
            <div className="orbital-progress" aria-hidden="true">
              <div
                ref={progressBarRef}
                className="orbital-progress__fill"
              />
            </div>
            <span className="orbital-hint">
              CUỘN ĐỂ XOAY QUỸ ĐẠO · 01 → 06
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
