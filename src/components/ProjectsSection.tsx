import { CSSProperties, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Project } from "../data/portfolio";
import OrbitalCanvas from "./OrbitalCanvas";

type ProjectsSectionProps = {
  projects: Project[];
  onScrollToY: (y: number) => void;
};

function ProjectsSection({ projects, onScrollToY }: ProjectsSectionProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef(0);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const accents = useMemo(
    () => projects.map((project) => project.accentRgb),
    [projects]
  );

  useEffect(() => {
    const stage = stageRef.current;
    const slides = slideRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );
    if (!stage || slides.length === 0) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 900px) and (prefers-reduced-motion: no-preference)",
      () => {
        const count = slides.length;
        const maxIndex = Math.max(1, count - 1);

        slides.forEach((slide, idx) => {
          gsap.set(slide, {
            opacity: idx === 0 ? 1 : 0,
            y: idx === 0 ? 0 : 42,
            scale: idx === 0 ? 1 : 0.96,
          });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            id: "projects-pin",
            trigger: stage,
            start: "top top",
            end: `+=${count * 90}%`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              progressRef.current = self.progress;
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress.toFixed(
                  4
                )})`;
              }
              const nextIndex = Math.min(
                maxIndex,
                Math.max(0, Math.round(self.progress * maxIndex))
              );
              if (nextIndex !== activeIndexRef.current) {
                activeIndexRef.current = nextIndex;
                setActiveIndex(nextIndex);
              }
            },
          },
        });

        tl.to({}, { duration: maxIndex }, 0);

        slides.forEach((slide, idx) => {
          if (idx > 0) {
            tl.to(
              slide,
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.28,
                ease: "power2.out",
                immediateRender: false,
              },
              idx - 0.5
            );
          }

          if (idx < count - 1) {
            tl.to(
              slide,
              {
                opacity: 0,
                y: -48,
                scale: 0.96,
                duration: 0.24,
                ease: "power2.in",
                immediateRender: false,
              },
              idx + 0.22
            );
          }
        });

        return () => {
          ScrollTrigger.getById("projects-pin")?.kill();
        };
      }
    );

    return () => {
      mm.revert();
    };
  }, [projects]);

  const handleJumpToProject = (index: number) => {
    const st = ScrollTrigger.getById("projects-pin");
    if (!st) {
      slideRefs.current[index]?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      return;
    }

    const maxIndex = Math.max(1, projects.length - 1);
    const ratio = index / maxIndex;
    const rawTarget = st.start + (st.end - st.start) * ratio;
    const targetY =
      index === 0
        ? st.start + 4
        : index === maxIndex
        ? st.end - 4
        : rawTarget;
    onScrollToY(targetY);
  };

  const currentProject = projects[activeIndex] ?? projects[0];
  const stageStyle = {
    "--project-accent": currentProject?.accent ?? "#3b82f6",
  } as CSSProperties;

  return (
    <section id="projects" className="projects-section">
      <div ref={stageRef} className="projects-stage" style={stageStyle}>
        <OrbitalCanvas progressRef={progressRef} accents={accents} />

        <div className="container projects-stage__inner">
          <div className="projects-hud">
            <div className="projects-hud__left">
              <span className="space-pill">DỰ ÁN NỔI BẬT</span>
              <h2 className="projects-hud__heading">
                Những project kể được câu chuyện.
              </h2>
            </div>

            <div className="projects-hud__controls">
              <span className="projects-counter">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")}
              </span>
              <div
                className="projects-dots"
                role="tablist"
                aria-label="Chọn dự án nổi bật"
              >
                {projects.map((project, idx) => (
                  <button
                    key={project.name}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    className={`project-dot ${
                      idx === activeIndex ? "is-active" : ""
                    }`}
                    style={
                      { "--dot-accent": project.accent } as CSSProperties
                    }
                    onClick={() => handleJumpToProject(idx)}
                    title={project.name}
                  >
                    <span className="project-dot__num">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="project-dot__name">{project.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="projects-viewport">
            {projects.map((project, idx) => {
              const slideStyle = {
                "--slide-accent": project.accent,
              } as CSSProperties;

              return (
                <article
                  key={project.name}
                  ref={(el) => {
                    slideRefs.current[idx] = el;
                  }}
                  className={`orbital-slide ${
                    idx === activeIndex ? "is-active" : ""
                  }`}
                  style={slideStyle}
                >
                  <div className="orbital-slide__copy">
                    <div className="orbital-slide__meta">
                      <span className="orbital-slide__index">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="orbital-slide__category">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="orbital-slide__title">{project.name}</h3>

                    <p className="orbital-slide__desc">{project.description}</p>

                    <div className="orbital-slide__tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="space-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="orbital-slide__actions">
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn--project"
                      >
                        Xem trên GitHub ↗
                      </a>
                    </div>
                  </div>

                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="orbital-slide__visual"
                    aria-label={`Mở ${project.name} trên GitHub`}
                  >
                    <div className="orbital-visual-frame">
                      <img
                        src={project.image}
                        alt={project.name}
                        decoding="async"
                      />
                    </div>
                  </a>
                </article>
              );
            })}
          </div>

          <div className="projects-footer-bar">
            <div className="projects-progress-track" aria-hidden="true">
              <div
                ref={progressBarRef}
                className="projects-progress-fill"
              />
            </div>
            <span className="projects-scroll-hint">
              CUỘN ĐỂ CHUYỂN CẢNH DỰ ÁN
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
