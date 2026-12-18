import { useEffect, useRef, useState } from "react";
import type { DisclosureTier } from "../data/portfolio";

type DisclosureSectionProps = {
  tiers: DisclosureTier[];
  highlights: string[];
  onScrollToY: (y: number) => void;
};

function DisclosureSection({
  tiers,
  highlights,
  onScrollToY,
}: DisclosureSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeTier, setActiveTier] = useState(0);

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

      const nextTier =
        progressed < 0.34 ? 0 : progressed < 0.68 ? 1 : 2;
      setActiveTier((prev) => (prev === nextTier ? prev : nextTier));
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
  }, []);

  const handleSelectTier = (idx: number) => {
    setActiveTier(idx);
    const track = trackRef.current;
    const isDesktop = window.matchMedia(
      "(min-width: 900px) and (prefers-reduced-motion: no-preference)"
    ).matches;

    if (!track || !isDesktop) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(0, track.offsetHeight - window.innerHeight);
    const targetRatios = [0.02, 0.5, 0.88];
    const targetY = top + scrollable * (targetRatios[idx] ?? 0);
    onScrollToY(targetY);
  };

  const current = tiers[activeTier] ?? tiers[0];

  return (
    <section
      id="about"
      ref={trackRef}
      className="disclosure-track"
      data-theme={current.theme}
    >
      <div className="disclosure-sticky">
        <div className="disclosure-halftone" aria-hidden="true" />

        <div className="container disclosure-stage">
          <div className="disclosure-topbar">
            <div className="disclosure-eyebrow">
              <span className="status-dot" aria-hidden="true" />
              <span>{current.eyebrow}</span>
            </div>

            <div
              className="tier-tabs"
              role="tablist"
              aria-label="Chọn lớp hồ sơ"
            >
              {tiers.map((tier, idx) => (
                <button
                  key={tier.index}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeTier}
                  className={`tier-tab ${idx === activeTier ? "is-active" : ""}`}
                  onClick={() => handleSelectTier(idx)}
                >
                  {tier.badge}
                </button>
              ))}
            </div>
          </div>

          <div className="disclosure-grid">
            <div className="disclosure-narrative">
              <h2 className="disclosure-headline">{current.headline}</h2>
              <p className="disclosure-copy">{current.description}</p>

              <div className="profile-badge">
                <img
                  src="https://avatars.githubusercontent.com/u/184813561?v=4"
                  alt="Trần Văn Hậu"
                  className="profile-badge__avatar"
                />
                <div>
                  <div className="profile-badge__name">Trần Văn Hậu</div>
                  <div className="profile-badge__role">
                    Web Developer · Blockchain Enthusiast
                  </div>
                </div>
              </div>

              <ul className="disclosure-highlights">
                {highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="ledger-wrap">
              <div className="ledger-halo" aria-hidden="true" />
              <div className="ledger-copy-ghost ledger-copy-ghost--one" aria-hidden="true">
                <span className="copy-stamp">COPY</span>
              </div>
              <div className="ledger-copy-ghost ledger-copy-ghost--two" aria-hidden="true">
                <span className="copy-stamp">LOG</span>
              </div>

              <div className="ledger-card">
                <div className="ledger-scanline" aria-hidden="true" />
                <div className="ledger-sprockets" aria-hidden="true">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span key={i} />
                  ))}
                </div>

                <div className="ledger-card__content">
                  <div className="ledger-card__header">
                    <span>ENGINEER DOSSIER · PTIT</span>
                    <span>VERIFIED RECORD</span>
                  </div>

                  {tiers.map((tier, idx) => {
                    const isFocused = idx === activeTier;
                    return (
                      <div
                        key={tier.index}
                        className={`ledger-group ${
                          isFocused ? "is-focused" : "is-dimmed"
                        }`}
                      >
                        <div className="ledger-group__head">
                          <span className="tier-pill">{tier.badge}</span>
                          {idx === 2 ? (
                            <span className="ledger-tag-dark">ON-CHAIN</span>
                          ) : null}
                        </div>

                        <div className="ledger-rows">
                          {tier.rows.map((row) => (
                            <div key={row.label} className="ledger-row">
                              <span className="ledger-row__key">
                                {row.label}
                              </span>
                              <span className="ledger-row__val">
                                {row.value}
                                {row.masked && isFocused ? (
                                  <span className="redact-pill">
                                    {row.masked}
                                  </span>
                                ) : null}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DisclosureSection;
