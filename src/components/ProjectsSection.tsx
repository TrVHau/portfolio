import type { Project } from "../data/portfolio";

type ProjectsSectionProps = {
  projects: Project[];
};

function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="obsidian-band">
      <div className="container">
        <div className="band-rule" data-reveal="rule" aria-hidden="true" />

        <div className="band-header" data-reveal="up">
          <div className="band-header__left">
            <span className="band-eyebrow">● 06 DỰ ÁN NỔI BẬT</span>
            <h2 className="band-title">
              Dự án thực chiến.
              <br />
              Từ lõi hệ thống đến on-chain.
            </h2>
          </div>

          <p className="band-sub">
            Các dự án công khai tự thiết kế và triển khai end-to-end: sàn giao
            dịch mô phỏng, daemon mạng Linux bằng Rust/GTK4, trình phát nhạc TUI,
            DeFi lending và mạng P2P blockchain.
          </p>
        </div>

        <div className="obsidian-grid">
          {projects.map((project, idx) => (
            <article
              key={project.name}
              className="obsidian-card obsidian-card--project"
              data-reveal="up"
              style={{ transitionDelay: `${(idx % 3) * 90}ms` }}
            >
              <div className="obsidian-card__eyebrow">
                {String(idx + 1).padStart(2, "0")} · {project.category}
              </div>

              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="obsidian-card__media"
              >
                <img src={project.image} alt={project.name} loading="lazy" />
              </a>

              <div className="obsidian-card__body">
                <h3 className="obsidian-card__title">{project.name}</h3>
                <p className="obsidian-card__desc">{project.description}</p>
              </div>

              <div className="obsidian-card__foot">
                <div className="obsidian-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="mono-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="obsidian-card__link"
                >
                  XEM MÃ NGUỒN ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
