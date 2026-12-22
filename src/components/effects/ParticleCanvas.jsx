import { useEffect, useRef } from 'react';
import { settings } from '../../data/settings.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';

/**
 * 떠오르는 물방울과 떠다니는 빛 알갱이를 그립니다.
 * backgrounds.js 의 effects 에 bubbles, dust 를 적은 배경에만 나오고, 개수는 거기서 정합니다.
 * 많아도 가볍게 돌도록 한 장의 그림판에 그리고, 브라우저 탭이 안 보일 때는 저절로 멈춥니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 *
 * @param {object} props
 * @param {number} [props.bubbles] 물방울 개수
 * @param {number} [props.dust] 빛 알갱이 개수
 * @param {string} [props.tint='214,228,226'] 알갱이 색 (빨강,초록,파랑 0~255)
 */
export default function ParticleCanvas({ bubbles = settings.particles.bubbles, dust = settings.particles.dust, tint = '214,228,226' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let w = 0;
    let h = 0;
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, settings.particles.maxDevicePixelRatio);

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const rand = (a, b) => a + Math.random() * (b - a);
    const makeBubble = (initial) => ({
      x: rand(0, w),
      y: initial ? rand(0, h) : h + rand(10, 80),
      r: rand(1.5, 6),
      speed: rand(18, 55),
      wobble: rand(0.6, 2),
      phase: rand(0, Math.PI * 2),
      alpha: rand(0.25, 0.7),
    });
    const makeDust = () => ({
      x: rand(0, w),
      y: rand(0, h),
      r: rand(0.4, 1.6),
      vx: rand(-6, 6),
      vy: rand(-4, 4),
      phase: rand(0, Math.PI * 2),
      twinkle: rand(0.5, 1.8),
    });

    const B = Array.from({ length: reduced ? Math.min(6, bubbles) : bubbles }, () => makeBubble(true));
    const D = Array.from({ length: reduced ? Math.min(12, dust) : dust }, makeDust);

    let last = performance.now();
    const draw = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);

      for (const p of D) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < 0) p.x += w;
        if (p.x > w) p.x -= w;
        if (p.y < 0) p.y += h;
        if (p.y > h) p.y -= h;
        const a = 0.25 + 0.35 * Math.sin(now / 1000 * p.twinkle + p.phase);
        ctx.fillStyle = `rgba(${tint},${Math.max(0, a)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < B.length; i++) {
        const b = B[i];
        b.y -= b.speed * dt;
        const x = b.x + Math.sin(now / 1000 * b.wobble + b.phase) * 8;
        if (b.y < -20) B[i] = makeBubble(false);
        const g = ctx.createRadialGradient(x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.1, x, b.y, b.r);
        g.addColorStop(0, `rgba(255,255,255,${b.alpha})`);
        g.addColorStop(0.6, `rgba(${tint},${b.alpha * 0.25})`);
        g.addColorStop(1, `rgba(${tint},${b.alpha * 0.6})`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(draw);
    };
    const onVisibility = () => (document.hidden ? cancelAnimationFrame(raf) : start());

    start();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [bubbles, dust, tint, reduced]);

  return <canvas ref={ref} className="particle-canvas" aria-hidden />;
}
