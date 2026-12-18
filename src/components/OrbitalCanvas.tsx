import { MutableRefObject, useEffect, useRef } from "react";

type OrbitalCanvasProps = {
  progressRef: MutableRefObject<number>;
  accents: [number, number, number][];
};

type MicroDot = {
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

    const dots: MicroDot[] = Array.from({ length: 120 }, (_, i) => ({
      x: ((i * 79 + 17) % 997) / 997,
      y: ((i * 139 + 41) % 991) / 991,
      r: 0.65 + ((i * 29) % 10) * 0.11,
      alpha: 0.18 + ((i * 19) % 10) * 0.055,
      speed: 0.32 + ((i * 23) % 7) * 0.11,
      phase: (i * 1.35) % (Math.PI * 2),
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

      const cA = accents[idxA] ?? [196, 255, 255];
      const cB = accents[idxB] ?? cA;
      const r = Math.round(lerp(cA[0], cB[0], localT));
      const g = Math.round(lerp(cA[1], cB[1], localT));
      const b = Math.round(lerp(cA[2], cB[2], localT));

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      // Shield pure #000000 obsidian ground
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, width, height);

      // Radial cryptographic glow around the right-side orbital center
      const centerX = width * 0.67;
      const centerY = height * 0.52;
      const auraRadius = Math.max(width, height) * 0.62;
      const aura = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        auraRadius
      );
      aura.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.16)`);
      aura.addColorStop(0.4, `rgba(${r}, ${g}, ${b}, 0.06)`);
      aura.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      // Subtle drifting halftone stars with scroll parallax
      for (const d of dots) {
        const px = ((d.x * width - p * 85 * d.speed) % width + width) % width;
        const py =
          ((d.y * height + Math.sin(time * 0.24 * d.speed + d.phase) * 3) %
            height +
            height) %
          height;
        const twinkle = reducedMotion
          ? d.alpha
          : d.alpha * (0.6 + 0.4 * Math.sin(time * 1.4 * d.speed + d.phase));
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${twinkle.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4 concentric precision orbital rings rotated by scroll progress + gentle time
      const baseScale = Math.min(width * 0.54, height * 0.68);
      const rings = [
        { radius: baseScale * 0.34, speed: 0.22, alpha: 0.28, dash: [12, 10], ticks: 16 },
        { radius: baseScale * 0.52, speed: -0.15, alpha: 0.22, dash: [], ticks: 24 },
        { radius: baseScale * 0.72, speed: 0.11, alpha: 0.16, dash: [4, 12], ticks: 32 },
        { radius: baseScale * 0.94, speed: -0.08, alpha: 0.11, dash: [], ticks: 0 },
      ];

      rings.forEach((ring, idx) => {
        const angle =
          (reducedMotion ? 0 : time * ring.speed) +
          p * Math.PI * (idx % 2 === 0 ? 3.0 : -2.4) +
          idx * 0.85;

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(angle);

        // Main hairline orbital ring
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${ring.alpha})`;
        ctx.lineWidth = idx === 1 ? 1.25 : 0.95;
        ctx.setLineDash(ring.dash);
        ctx.beginPath();
        ctx.arc(0, 0, ring.radius, 0, Math.PI * 2);
        ctx.stroke();

        // Precision degree tick marks around the perimeter
        if (ring.ticks > 0) {
          ctx.setLineDash([]);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(ring.alpha * 1.35).toFixed(2)})`;
          ctx.lineWidth = 0.85;
          for (let t = 0; t < ring.ticks; t++) {
            const theta = (t / ring.ticks) * Math.PI * 2;
            const inner = ring.radius - (t % 4 === 0 ? 6 : 3);
            const outer = ring.radius + (t % 4 === 0 ? 6 : 3);
            ctx.beginPath();
            ctx.moveTo(Math.cos(theta) * inner, Math.sin(theta) * inner);
            ctx.lineTo(Math.cos(theta) * outer, Math.sin(theta) * outer);
            ctx.stroke();
          }
        }

        // Bright active highlight arc
        ctx.setLineDash([]);
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(0.85, ring.alpha * 2.5).toFixed(2)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, 0, ring.radius, -0.5, 0.85);
        ctx.stroke();

        // Orbiting glowing node
        const nx = Math.cos(0.85) * ring.radius;
        const ny = Math.sin(0.85) * ring.radius;
        const nodeGlow = ctx.createRadialGradient(nx, ny, 0, nx, ny, 12);
        nodeGlow.addColorStop(0, "#ffffff");
        nodeGlow.addColorStop(0.35, `rgba(${r}, ${g}, ${b}, 0.85)`);
        nodeGlow.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = nodeGlow;
        ctx.beginPath();
        ctx.arc(nx, ny, 12, 0, Math.PI * 2);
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

  return <canvas ref={canvasRef} className="orbital-canvas" aria-hidden="true" />;
}

export default OrbitalCanvas;
