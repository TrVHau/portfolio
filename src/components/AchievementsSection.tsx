import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { Achievement } from "../data/portfolio";
import SectionHeader from "./SectionHeader";

type AchievementsSectionProps = {
  achievements: Achievement[];
};

function AchievementsSection({ achievements }: AchievementsSectionProps) {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = grid.querySelectorAll<HTMLElement>(".achievement-card");
      gsap.from(cards, {
        opacity: 0,
        y: 28,
        duration: 0.65,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: grid,
          start: "top 84%",
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="achievements" className="light-section">
      <div className="container">
        <SectionHeader
          pill="THÀNH TỰU"
          title="Những cột mốc đáng nhớ."
          description="Thuật toán thi đấu và sản phẩm Web3 thực chiến trên sân khấu hackathon."
          theme="light"
        />

        <div ref={gridRef} className="achievements-grid">
          {achievements.map((item, idx) => (
            <article key={item.title} className="achievement-card">
              <div className="achievement-card__img">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="achievement-card__body">
                <span className="achievement-card__num">
                  0{idx + 1}
                </span>
                <h3 className="achievement-card__title">{item.title}</h3>
                <p className="achievement-card__desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AchievementsSection;
