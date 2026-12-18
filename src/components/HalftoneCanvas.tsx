import { useEffect, useRef } from "react";

type HalftoneCanvasProps = {
  variant: "hero" | "footer";
};

function HalftoneCanvas({ variant }: HalftoneCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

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
      const t = timeMs * 0.00075;
      ctx.save();
      ctx.scale(dpr, dpr);

      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, width, height);

      const cell = width < 700 ? 15 : 18;
      const cols = Math.ceil(width / cell) + 1;
      const rows = Math.ceil(height / cell) + 1;
      const maxR = cell * 0.43;

      for (let row = 0; row < rows; row++) {
        const ny = row / Math.max(1, rows - 1);
        for (let col = 0; col < cols; col++) {
          const nx = col / Math.max(1, cols - 1);
          const x = col * cell + (row % 2 === 0 ? 0 : cell * 0.25);
          const y = row * cell;

          // Layered directional wave pattern resembling Shield.fi halftone matrix
          const waveA = Math.sin(nx * 5.2 + ny * 3.4 - t * 1.15);
          const waveB = Math.cos(nx * 2.8 - ny * 4.6 + t * 0.85);
          const field = (waveA * 0.58 + waveB * 0.42 + 1) * 0.5;

          const envelope =
            variant === "hero"
              ? Math.pow(Math.max(0.05, 1.08 - ny * 0.85), 1.1)
              : Math.pow(Math.min(1, ny * 1.15 + 0.12), 1.25);

          const intensity = Math.max(0, Math.min(1, field * envelope));
          if (intensity < 0.08) continue;

          const r = maxR * Math.pow(intensity, 1.25);
          if (r < 0.65) continue;

          if (intensity > 0.72) {
            ctx.fillStyle =
              (col + row) % 3 === 0
                ? "rgba(193, 255, 217, 0.92)"
                : "rgba(196, 255, 255, 0.92)";
          } else if (intensity > 0.42) {
            ctx.fillStyle = `rgba(78, 165, 178, ${(0.35 + intensity * 0.55).toFixed(
              2
            )})`;
          } else {
            ctx.fillStyle = `rgba(53, 117, 127, ${(0.2 + intensity * 0.6).toFixed(
              2
            )})`;
          }

          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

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
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      className={`halftone-canvas halftone-canvas--${variant}`}
      aria-hidden="true"
    />
  );
}

export default HalftoneCanvas;
