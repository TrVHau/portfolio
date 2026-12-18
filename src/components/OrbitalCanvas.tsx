import { MutableRefObject, useEffect, useRef } from "react";

type OrbitalCanvasProps = {
  progressRef: MutableRefObject<number>;
  accents: [number, number, number][];
};

type Star = {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  phase: number;
};

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function OrbitalCanvas({ progressRef, accents }: OrbitalCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const stars: Star[] = Array.from({ length: 135 }, (_, i) => ({
      x: ((i * 73 + 19) % 997) / 997,
      y: ((i * 137 + 43) % 991) / 991,
      r: 0.6 + ((i * 31) % 10) * 0.14,
      alpha: 0.25 + ((i * 17) % 10) * 0.065,
      speed: 0.35 + ((i * 23) % 7) * 0.12,
      phase: (i * 1.3) % (Math.PI * 2),
    }));

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    };

    const drawFrame = (timeMs: number) => {
      const time = timeMs * 0.001;
      const p = Math.min(1, Math.max(0, progressRef.current));
      const maxIdx = Math.max(1, accents.length - 1);
      const scaled = p * maxIdx;
      const idxA = Math.min(accents.length - 1, Math.floor(scaled));
      const idxB = Math.min(accents.length - 1, idxA + 1);
      const localT = scaled - idxA;

      const cA = accents[idxA] ?? [59, 130, 246];
      const cB = accents[idxB] ?? cA;
      const r = Math.round(lerp(cA[0], cB[0], localT));
      const g = Math.round(lerp(cA[1], cB[1], localT));
      const b = Math.round(lerp(cA[2], cB[2], localT));

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Deep space base
      ctx.fillStyle = "#060916";
      ctx.fillRect(0, 0, width, height);

      // Primary radial nebula shifted smoothly with scroll
      const orbX = width * (0.64 + Math.sin(p * Math.PI * 2) * 0.07);
      const orbY = height * (0.5 + Math.cos(p * Math.PI * 1.5) * 0.05);
      const nebulaRadius = Math.max(width, height) * 0.72;

      const grad = ctx.createRadialGradient(
        orbX,
        orbY,
        0,
        orbX,
        orbY,
        nebulaRadius
      );
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.24)`);
      grad.addColorStop(0.38, `rgba(${r}, ${g}, ${b}, 0.09)`);
      grad.addColorStop(0.72, "rgba(15, 23, 46, 0.04)");
      grad.addColorStop(1, "rgba(6, 9, 22, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Secondary subtle top-left counter-glow
      const secGrad = ctx.createRadialGradient(
        width * 0.16,
        height * 0.22,
        0,
        width * 0.16,
        height * 0.22,
        width * 0.45
      );
      secGrad.addColorStop(0, "rgba(37, 99, 235, 0.12)");
      secGrad.addColorStop(1, "rgba(6, 9, 22, 0)");
      ctx.fillStyle = secGrad;
      ctx.fillRect(0, 0, width, height);

      // Drifting & twinkling starfield
      for (const s of stars) {
        const px = ((s.x * width + p * -70 * s.speed) % width + width) % width;
        const py =
          ((s.y * height + Math.sin(time * 0.25 * s.speed + s.phase) * 4) %
            height +
            height) %
          height;
        const twinkle = reducedMotion
          ? s.alpha
          : s.alpha * (0.65 + 0.35 * Math.sin(time * 1.6 * s.speed + s.phase));
        ctx.fillStyle = `rgba(226, 236, 255, ${twinkle.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Concentric orbital rings inspired by Sky Mavis stage
      const ringCenterX = width * 0.67;
      const ringCenterY = height * 0.52;
      const baseScale = Math.min(width * 0.55, height * 0.68);
      const ringConfigs = [
        { radius: baseScale * 0.34, speed: 0.24, alpha: 0.28, dash: [14, 10] },
        { radius: baseScale * 0.52, speed: -0.16, alpha: 0.2, dash: [] },
        { radius: baseScale * 0.72, speed: 0.12, alpha: 0.15, dash: [6, 14] },
        { radius: baseScale * 0.94, speed: -0.09, alpha: 0.1, dash: [] },
      ];

      ringConfigs.forEach((ring, idx) => {
        const angle =
          (reducedMotion ? 0 : time * ring.speed) +
          p * Math.PI * (idx % 2 === 0 ? 2.2 : -1.8) +
          idx * 0.9;

        ctx.save();
        ctx.translate(ringCenterX, ringCenterY);
        ctx.rotate(angle);

        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${ring.alpha})`;
        ctx.lineWidth = idx === 1 ? 1.4 : 1;
        ctx.setLineDash(ring.dash);
        ctx.beginPath();
        ctx.arc(0, 0, ring.radius, 0, Math.PI * 2);
        ctx.stroke();

        // Bright partial highlight arc
        ctx.setLineDash([]);
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(ring.alpha * 2.1).toFixed(
          2
        )})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, 0, ring.radius, -0.45, 0.75);
        ctx.stroke();

        // Orbiting luminous node on the ring
        const nodeX = Math.cos(0.75) * ring.radius;
        const nodeY = Math.sin(0.75) * ring.radius;
        const nodeGlow = ctx.createRadialGradient(
          nodeX,
          nodeY,
          0,
          nodeX,
          nodeY,
          14
        );
        nodeGlow.addColorStop(0, `rgba(255, 255, 255, 0.95)`);
        nodeGlow.addColorStop(0.35, `rgba(${r}, ${g}, ${b}, 0.85)`);
        nodeGlow.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = nodeGlow;
        ctx.beginPath();
        ctx.arc(nodeX, nodeY, 14, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      });

      ctx.restore();
    };

    resize();

    if (reducedMotion) {
      drawFrame(0);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && !reducedMotion && !rafId) {
          rafId = requestAnimationFrame(loop);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const loop = (ts: number) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      drawFrame(ts);
      rafId = requestAnimationFrame(loop);
    };

    if (!reducedMotion) {
      rafId = requestAnimationFrame(loop);
    }

    const handleResize = () => {
      resize();
      if (reducedMotion) {
        drawFrame(0);
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, [accents, progressRef]);

  return (
    <canvas
      ref={canvasRef}
      className="orbital-canvas"
      aria-hidden="true"
    />
  );
}

export default OrbitalCanvas;
