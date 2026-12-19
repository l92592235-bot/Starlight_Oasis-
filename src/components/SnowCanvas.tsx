import React, { useEffect, useRef } from 'react';
import { EnvironmentTheme, PondRipple, SnowDensity } from '../types/game';

export interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
}

interface SnowCanvasProps {
  environment: EnvironmentTheme;
  density: SnowDensity;
  ripples: PondRipple[];
  burstRequest: { id: number; xPercent: number; yPercent: number; color?: string } | null;
  reducedMotion: boolean;
}

interface AmbientParticle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  alpha: number;
  swayOffset: number;
}

const DENSITY_COUNTS: Record<SnowDensity, number> = {
  gentle: 55,
  medium: 110,
  blizzard: 185,
};

export const SnowCanvas: React.FC<SnowCanvasProps> = ({
  environment,
  density,
  ripples,
  burstRequest,
  reducedMotion,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<AmbientParticle[]>([]);
  const burstsRef = useRef<BurstParticle[]>([]);
  const ripplesRef = useRef<PondRipple[]>(ripples);

  useEffect(() => {
    ripplesRef.current = ripples;
  }, [ripples]);

  useEffect(() => {
    if (!burstRequest || !canvasRef.current) return;
    const width = canvasRef.current.width;
    const height = canvasRef.current.height;
    const cx = (burstRequest.xPercent / 100) * width;
    const cy = (burstRequest.yPercent / 100) * height;
    const count = reducedMotion ? 6 : 18;
    const isDesertEnv = environment === 'desert_day' || environment === 'desert_night';
    const baseColor =
      burstRequest.color ??
      (environment === 'desert_night'
        ? 'rgba(199, 210, 254, 1)'
        : isDesertEnv
        ? 'rgba(253, 230, 138, 1)'
        : 'rgba(224, 242, 254, 1)');

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const speed = 0.7 + Math.random() * 2.1;
      burstsRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.6,
        radius: 1.8 + Math.random() * 2.6,
        alpha: 0.95,
        color: baseColor,
      });
    }
  }, [burstRequest, reducedMotion, environment]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const targetCount = reducedMotion ? 20 : DENSITY_COUNTS[density];
    particlesRef.current = Array.from({ length: targetCount }, () => {
      const isDesert = environment === 'desert_day' || environment === 'desert_night';
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: isDesert ? 0.9 + Math.random() * 2.0 : 1.1 + Math.random() * 2.6,
        speedY: isDesert
          ? (Math.random() - 0.35) * 0.35
          : 0.35 + Math.random() * (density === 'blizzard' ? 1.5 : 0.85),
        speedX: isDesert
          ? 0.45 + Math.random() * (density === 'blizzard' ? 1.45 : 0.65)
          : (Math.random() - 0.5) * 0.35,
        alpha: 0.25 + Math.random() * 0.52,
        swayOffset: Math.random() * Math.PI * 2,
      };
    });

    let animationId = 0;
    let tick = 0;

    const render = () => {
      tick += 0.015;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const isDesert = environment === 'desert_day' || environment === 'desert_night';
      const isDesertNight = environment === 'desert_night';
      const particles = particlesRef.current;
      for (let i = 0; i < particles.length; i++) {
        const f = particles[i];
        if (!reducedMotion) {
          if (isDesert) {
            f.x += f.speedX;
            f.y += f.speedY + Math.sin(tick + f.swayOffset) * 0.25;
            if (f.x > canvas.width + 8) {
              f.x = -8;
              f.y = Math.random() * canvas.height;
            }
            if (f.y > canvas.height + 8) f.y = -8;
            if (f.y < -8) f.y = canvas.height + 8;
          } else {
            f.y += f.speedY;
            f.x += f.speedX + Math.sin(tick + f.swayOffset) * 0.32;
            if (f.y > canvas.height + 8) {
              f.y = -8;
              f.x = Math.random() * canvas.width;
            }
            if (f.x > canvas.width + 8) f.x = -8;
            if (f.x < -8) f.x = canvas.width + 8;
          }
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = isDesertNight
          ? `rgba(224, 231, 255, ${f.alpha})`
          : isDesert
          ? `rgba(253, 224, 150, ${f.alpha})`
          : environment === 'ice_night'
          ? `rgba(219, 234, 254, ${f.alpha})`
          : `rgba(235, 248, 255, ${f.alpha})`;
        ctx.fill();
      }

      // Draw pond / oasis ripples
      const now = Date.now();
      for (let i = 0; i < ripplesRef.current.length; i++) {
        const r = ripplesRef.current[i];
        const age = (now - r.createdAt) / 1400;
        if (age >= 0 && age <= 1) {
          const rx = (r.x / 100) * canvas.width;
          const ry = (r.y / 100) * canvas.height;
          const radiusX = 12 + age * 68;
          const radiusY = radiusX * 0.36;
          const opacity = (1 - age) * 0.65;

          ctx.beginPath();
          ctx.ellipse(rx, ry, radiusX, radiusY, 0, 0, Math.PI * 2);
          ctx.strokeStyle = isDesertNight
            ? `rgba(199, 210, 254, ${opacity})`
            : isDesert
            ? `rgba(253, 230, 138, ${opacity})`
            : `rgba(186, 230, 253, ${opacity})`;
          ctx.lineWidth = 1.6;
          ctx.stroke();

          if (age > 0.15) {
            const innerAge = age - 0.15;
            ctx.beginPath();
            ctx.ellipse(rx, ry, 6 + innerAge * 46, (6 + innerAge * 46) * 0.36, 0, 0, Math.PI * 2);
            ctx.strokeStyle = isDesertNight
              ? `rgba(224, 231, 255, ${(1 - age) * 0.42})`
              : isDesert
              ? `rgba(254, 243, 199, ${(1 - age) * 0.42})`
              : `rgba(224, 242, 254, ${(1 - age) * 0.4})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw burst particles
      const nextBursts: BurstParticle[] = [];
      for (let i = 0; i < burstsRef.current.length; i++) {
        const p = burstsRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        p.alpha -= 0.022;
        if (p.alpha > 0.03) {
          nextBursts.push(p);
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
          ctx.restore();
        }
      }
      burstsRef.current = nextBursts;

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [environment, density, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      aria-hidden="true"
    />
  );
};
