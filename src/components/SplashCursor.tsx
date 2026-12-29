import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface SplashParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  decay: number;
  hueShift: number;
  kind: 'trail' | 'droplet';
}

interface RippleRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

const SPLASH_RGB = { r: 79, g: 140, b: 255 }; // #4f8cff

/**
 * Fluid Splash Cursor overlay tuned to #4f8cff.
 * Renders velocity-reactive ink splashes, a trailing ribbon aura,
 * and click burst ripples with zero pointer interception.
 */
export function SplashCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const particles: SplashParticle[] = [];
    const ripples: RippleRing[] = [];
    const trail: Array<{ x: number; y: number; alpha: number; width: number }> = [];

    let lastX = -100;
    let lastY = -100;
    let hasMoved = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnSplash = (x: number, y: number, speed: number) => {
      const clamped = Math.min(speed, 45);
      const count = clamped > 18 ? 3 : clamped > 6 ? 2 : 1;

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const drift = (Math.random() * 0.9 + 0.25) * (0.6 + clamped * 0.04);
        const startR = 10 + Math.random() * 14 + clamped * 0.35;
        particles.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
          vx: Math.cos(angle) * drift,
          vy: Math.sin(angle) * drift,
          radius: startR,
          maxRadius: startR * (2.2 + Math.random() * 0.9),
          alpha: 0.44 + Math.random() * 0.14,
          decay: 0.015 + Math.random() * 0.008,
          hueShift: Math.floor((Math.random() - 0.5) * 24),
          kind: 'trail',
        });
      }

      if (particles.length > 130) {
        particles.splice(0, particles.length - 130);
      }
    };

    const spawnClickBurst = (x: number, y: number) => {
      ripples.push({
        x,
        y,
        radius: 8,
        maxRadius: 96,
        alpha: 0.72,
      });

      const dropletCount = 14;
      for (let i = 0; i < dropletCount; i++) {
        const angle = (Math.PI * 2 * i) / dropletCount + (Math.random() - 0.5) * 0.3;
        const spd = 2.2 + Math.random() * 4.4;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd,
          radius: 4 + Math.random() * 7,
          maxRadius: 16 + Math.random() * 12,
          alpha: 0.85,
          decay: 0.022 + Math.random() * 0.012,
          hueShift: Math.floor((Math.random() - 0.5) * 26),
          kind: 'droplet',
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      if (!hasMoved) {
        lastX = x;
        lastY = y;
        hasMoved = true;
      }
      const dx = x - lastX;
      const dy = y - lastY;
      const dist = Math.hypot(dx, dy);

      if (dist > 2) {
        trail.push({
          x,
          y,
          alpha: 0.58,
          width: Math.min(18, Math.max(5, dist * 0.45)),
        });
        if (trail.length > 26) trail.shift();
        spawnSplash(x, y, dist);
        lastX = x;
        lastY = y;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      spawnClickBurst(e.clientX, e.clientY);
    };

    const onPointerLeave = () => {
      hasMoved = false;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Expanding splash fluid blobs & click droplets in #4f8cff
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.kind === 'droplet') {
          p.vx *= 0.94;
          p.vy *= 0.94;
          p.radius = Math.min(p.maxRadius, p.radius + 0.16);
        } else {
          p.vx *= 0.96;
          p.vy *= 0.96;
          p.radius = Math.min(p.maxRadius, p.radius + 0.95);
        }
        p.alpha -= p.decay;

        if (p.alpha <= 0.01) {
          particles.splice(i, 1);
          continue;
        }

        const r = Math.min(255, Math.max(0, SPLASH_RGB.r + p.hueShift));
        const g = Math.min(255, Math.max(0, SPLASH_RGB.g + Math.round(p.hueShift * 0.6)));
        const b = SPLASH_RGB.b;

        if (p.kind === 'droplet') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 0.65, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.alpha.toFixed(3)})`;
          ctx.shadowColor = 'rgba(79, 140, 255, 0.7)';
          ctx.shadowBlur = 12;
          ctx.fill();
          ctx.shadowBlur = 0;
        } else {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
          grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(p.alpha * 0.62).toFixed(3)})`);
          grad.addColorStop(0.45, `rgba(79, 140, 255, ${(p.alpha * 0.34).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(79, 140, 255, 0)');
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        }
      }

      // 2. Tapered liquid ribbon trail along recent cursor path
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].alpha -= 0.028;
        trail[i].width *= 0.96;
        if (trail[i].alpha <= 0.01) {
          trail.splice(i, 1);
        }
      }
      if (trail.length > 1) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 1; i < trail.length; i++) {
          const prev = trail[i - 1];
          const curr = trail[i];
          const progress = i / trail.length;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = `rgba(79, 140, 255, ${(curr.alpha * progress * 0.85).toFixed(3)})`;
          ctx.lineWidth = Math.max(1.5, curr.width * progress);
          ctx.stroke();
        }
      }

      // 3. Click ripple rings
      for (let i = ripples.length - 1; i >= 0; i--) {
        const ring = ripples[i];
        ring.radius += (ring.maxRadius - ring.radius) * 0.1 + 1.8;
        ring.alpha -= 0.026;
        if (ring.alpha <= 0.01 || ring.radius >= ring.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(79, 140, 255, ${ring.alpha.toFixed(3)})`;
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(render);
    };

    resize();
    rafId = window.requestAnimationFrame(render);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] block"
    />
  );
}
