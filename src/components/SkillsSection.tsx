import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { SkillGroup } from "../data/portfolio";
import SectionHeader from "./SectionHeader";

type SkillsSectionProps = {
  skillGroups: SkillGroup[];
};

function SkillsSection({ skillGroups }: SkillsSectionProps) {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = grid.querySelectorAll<HTMLElement>(".skill-card");
      gsap.from(cards, {
        opacity: 0,
        y: 30,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: grid,
          start: "top 82%",
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <SectionHeader
          pill="KỸ NĂNG CỐT LÕI"
          title="Bộ skill hướng tới ship thật."
          description="Từ giao diện mượt mà, backend hiệu năng cao, hệ thống Linux/Rust cho tới smart contract on-chain."
          theme="dark"
          align="center"
        />

        <div ref={gridRef} className="skills-grid">
          {skillGroups.map((group, idx) => (
            <article key={group.title} className="skill-card">
              <div className="skill-card__top">
                <span className="skill-card__index">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="skill-card__count">
                  {group.items.length} công nghệ
                </span>
              </div>
              <h3 className="skill-card__title">{group.title}</h3>
              <div className="skill-card__tags">
                {group.items.map((skill) => (
                  <span key={skill} className="space-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
