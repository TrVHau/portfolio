import type { Achievement } from "../data/portfolio";

type AchievementsSectionProps = {
  achievements: Achievement[];
};

function AchievementsSection({ achievements }: AchievementsSectionProps) {
  return (
    <section id="achievements" className="obsidian-band obsidian-band--achievements">
      <div className="container">
        <div className="band-rule" data-reveal="rule" aria-hidden="true" />

        <div className="band-header" data-reveal="up">
          <div className="band-header__left">
            <span className="band-eyebrow">● THÀNH TỰU</span>
            <h2 className="band-title">Những cột mốc đáng nhớ.</h2>
          </div>

          <p className="band-sub">
            Kết hợp rèn luyện thuật toán thi đấu và xây dựng sản phẩm Web3 thực
            tế tại các cuộc thi lập trình và hackathon.
          </p>
        </div>

        <div className="obsidian-grid">
          {achievements.map((item, idx) => (
            <article
              key={item.title}
              className="obsidian-card obsidian-card--achievement"
              data-reveal="up"
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="obsidian-card__eyebrow">{item.category}</div>
              <div className="obsidian-card__media obsidian-card__media--photo">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="obsidian-card__body">
                <h3 className="obsidian-card__title">{item.title}</h3>
                <p className="obsidian-card__desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AchievementsSection;
