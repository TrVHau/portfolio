import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import AchievementsSection from "./components/AchievementsSection";
import DisclosureSection from "./components/DisclosureSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import Topbar from "./components/Topbar";
import {
  achievements,
  disclosureTiers,
  highlights,
  navItems,
  projects,
  skillGroups,
  stackMarquee,
} from "./data/portfolio";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!reducedMotion) {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.35,
      });
      lenisRef.current = lenis;

      const loop = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    const revealNodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    if (reducedMotion) {
      revealNodes.forEach((node) => node.classList.add("is-revealed"));
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    if (!reducedMotion) {
      revealNodes.forEach((node) => observer.observe(node));
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  const scrollToY = useCallback((y: number) => {
    setMenuOpen(false);
    const targetY = Math.max(0, y);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.0 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  }, []);

  const scrollToTarget = useCallback((href: string) => {
    setMenuOpen(false);

    if (href === "#home") {
      scrollToY(0);
      return;
    }

    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;

    const offset = href === "#about" || href === "#projects" ? 0 : -86;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset, duration: 1.05 });
    } else {
      const top =
        target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  }, [scrollToY]);

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
    window.setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="app-shell">
      <Topbar
        menuOpen={menuOpen}
        navItems={navItems}
        onToggleMenu={() => setMenuOpen((value) => !value)}
        onNavigate={scrollToTarget}
      />

      <main>
        <HeroSection
          stackMarquee={stackMarquee}
          onNavigateTo={scrollToTarget}
        />
        <DisclosureSection
          tiers={disclosureTiers}
          highlights={highlights}
          onScrollToY={scrollToY}
        />
        <ProjectsSection projects={projects} onScrollToY={scrollToY} />
        <SkillsSection skillGroups={skillGroups} />
        <AchievementsSection achievements={achievements} />
      </main>

      <Footer
        submitted={submitted}
        onSubmit={handleContactSubmit}
        onNavigateTo={scrollToTarget}
      />
    </div>
  );
}

export default App;
