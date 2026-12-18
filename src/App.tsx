import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import AchievementsSection from "./components/AchievementsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import IntroSequence from "./components/IntroSequence";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import TechMarquee from "./components/TechMarquee";
import Topbar from "./components/Topbar";
import {
  achievements,
  highlights,
  marqueeRows,
  navItems,
  projects,
  skillGroups,
} from "./data/portfolio";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const onNativeScroll = () => setScrolled(window.scrollY > 24);
    onNativeScroll();

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (!reducedMotion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
      lenisRef.current = lenis;

      lenis.on("scroll", ({ scroll }) => {
        setScrolled(scroll > 24);
        ScrollTrigger.update();
      });

      tick = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    } else {
      window.addEventListener("scroll", onNativeScroll, { passive: true });
    }

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }
    });

    return () => {
      cancelled = true;
      if (tick) {
        gsap.ticker.remove(tick);
      }
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
      window.removeEventListener("scroll", onNativeScroll);
    };
  }, []);

  const scrollToY = useCallback((y: number) => {
    setMenuOpen(false);
    const targetY = Math.max(0, y);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetY, { duration: 1.1 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  }, []);

  const scrollToTarget = useCallback(
    (href: string) => {
      setMenuOpen(false);

      if (href === "#home") {
        scrollToY(0);
        return;
      }

      if (href === "#about") {
        const introPin = ScrollTrigger.getById("intro-pin");
        if (introPin) {
          scrollToY(introPin.start + (introPin.end - introPin.start) * 0.82);
          return;
        }
      }

      if (href === "#projects") {
        const projectsPin = ScrollTrigger.getById("projects-pin");
        if (projectsPin) {
          scrollToY(projectsPin.start + 4);
          return;
        }
      }

      const target = document.querySelector(href);
      if (!target) return;

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target as HTMLElement, {
          offset: -72,
          duration: 1.1,
        });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [scrollToY]
  );

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
    window.setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="app-shell">
      <Topbar
        scrolled={scrolled}
        menuOpen={menuOpen}
        navItems={navItems}
        onToggleMenu={() => setMenuOpen((value) => !value)}
        onNavigate={scrollToTarget}
      />

      <main>
        <div className="dark-universe">
          <IntroSequence highlights={highlights} onNavigateTo={scrollToTarget} />
          <ProjectsSection projects={projects} onScrollToY={scrollToY} />
          <SkillsSection skillGroups={skillGroups} />
        </div>

        <div className="light-surface">
          <TechMarquee rows={marqueeRows} />
          <AchievementsSection achievements={achievements} />
          <ContactSection submitted={submitted} onSubmit={handleContactSubmit} />
          <Footer onNavigateTo={scrollToTarget} />
        </div>
      </main>
    </div>
  );
}

export default App;
