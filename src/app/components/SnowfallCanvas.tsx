import React, { useEffect, useRef } from "react";

interface SnowfallCanvasProps {
  className?: string;
  density?: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  kind: "crystal" | "flake";
  rotation: number;
  vRot: number;
  phase: number;
}

/**
 * Lightweight animated Christmas snowfall + crisp 6-branch white snow crystals (solid snow, no glowing bokeh).
 * Pauses automatically when offscreen, tab-hidden, or under prefers-reduced-motion.
 */
export default function SnowfallCanvas({
  className = "",
  density = 34,
}: SnowfallCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let rafId: number | null = null;
    let isVisible = true;
    let isTabVisible = document.visibilityState === "visible";

    const createParticle = (startRandomY: boolean): Particle => {
      const kind: Particle["kind"] = Math.random() > 0.65 ? "crystal" : "flake";
      return {
        x: Math.random() * Math.max(width, 320),
        y: startRandomY ? Math.random() * Math.max(height, 300) : -14,
        vx: (Math.random() - 0.5) * 0.34,
        vy: 0.4 + Math.random() * 0.65,
        size: kind === "crystal" ? 4 + Math.random() * 3.5 : 1.5 + Math.random() * 2,
        alpha: 0.45 + Math.random() * 0.45,
        kind,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.015,
        phase: Math.random() * Math.PI * 2,
      };
    };

    const particles: Particle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length === 0) {
        const count = reduceMotion ? Math.min(density, 18) : density;
        for (let i = 0; i < count; i++) {
          particles.push(createParticle(true));
        }
      }
    };

    const drawSnowCrystal = (x: number, y: number, r: number, rot: number, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.lineWidth = 1.2;
      ctx.lineCap = "round";

      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.rotate((Math.PI / 3) * i);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r);
        ctx.moveTo(-r * 0.28, -r * 0.62);
        ctx.lineTo(0, -r * 0.46);
        ctx.lineTo(r * 0.28, -r * 0.62);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (animate) {
          p.phase += 0.016;
          p.x += p.vx + Math.sin(p.phase) * 0.16;
          p.y += p.vy;
          p.rotation += p.vRot;

          if (p.y > height + 16) {
            particles[i] = createParticle(false);
            continue;
          }
          if (p.x > width + 16) p.x = -12;
          if (p.x < -16) p.x = width + 12;
        }

        if (p.kind === "crystal") {
          drawSnowCrystal(p.x, p.y, p.size, p.rotation, p.alpha * 0.8);
        } else {
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = () => {
      if (!isVisible || !isTabVisible || reduceMotion) {
        stopLoop();
        return;
      }
      drawFrame(true);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reduceMotion) {
        drawFrame(false);
        return;
      }
      if (isVisible && isTabVisible && rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    resize();
    startLoop();

    const ro = new ResizeObserver(() => {
      resize();
      if (reduceMotion) drawFrame(false);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.05 }
    );
    io.observe(canvas);

    const onVisibility = () => {
      isTabVisible = document.visibilityState === "visible";
      if (isTabVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      stopLoop();
      startLoop();
    };
    motionQuery.addEventListener?.("change", onMotionChange);

    return () => {
      stopLoop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener?.("change", onMotionChange);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
