import type { SkillGroup } from "../data/portfolio";

type SkillsSectionProps = {
  skillGroups: SkillGroup[];
};

function SkillsSection({ skillGroups }: SkillsSectionProps) {
  return (
    <section id="skills" className="obsidian-band obsidian-band--skills">
      <div className="container">
        <div className="band-rule band-rule--subtle" data-reveal="rule" aria-hidden="true" />

        <div className="skills-split">
          <div className="skills-split__intro" data-reveal="up">
            <span className="band-eyebrow">● 04 NHÓM KỸ NĂNG</span>
            <h2 className="band-title band-title--compact">
              Năng lực kỹ thuật &amp; công cụ
            </h2>
            <p className="band-sub">
              Phạm vi công nghệ sử dụng thực tế trong các dự án web, backend,
              Linux/Rust và smart contract.
            </p>
          </div>

          <div className="faq-list" data-reveal="up">
            {skillGroups.map((group, idx) => (
              <details
                key={group.title}
                className="faq-item"
                name="skills-accordion"
                open={idx === 0}
              >
                <summary className="faq-item__trigger">
                  <span className="faq-item__index">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="faq-item__title">{group.title}</span>
                  <span className="faq-item__icon" aria-hidden="true" />
                </summary>
                <div className="faq-item__content">
                  <p className="faq-item__summary">{group.summary}</p>
                  <div className="faq-item__tags">
                    {group.items.map((skill) => (
                      <span key={skill} className="mono-tag mono-tag--cyan">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
