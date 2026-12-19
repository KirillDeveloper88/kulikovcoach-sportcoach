import { useEffect, useRef } from 'react';
import { useTheme } from '../core/theme';

/** Гауссов пик — строительный блок волны ЭКГ. */
const g = (x: number, mu: number, s: number) => Math.exp(-((x - mu) ** 2) / (2 * s * s));
/** СИНТЕТИЧЕСКАЯ ЭКГ: P-зубец, QRS-комплекс, T-зубец. */
const ecg = (t: number) =>
  0.16 * g(t, 0.14, 0.025) - 0.1 * g(t, 0.235, 0.011) + g(t, 0.27, 0.013) - 0.22 * g(t, 0.305, 0.013) + 0.34 * g(t, 0.48, 0.05);

const hexToRgb = (hex: string, fb: string) => {
  const m = hex.trim().match(/^#?([0-9a-f]{6})$/i);
  if (!m) return fb;
  return `${parseInt(m[1].slice(0, 2), 16)},${parseInt(m[1].slice(2, 4), 16)},${parseInt(m[1].slice(4, 6), 16)}`;
};

interface Streak { x: number; y: number; len: number; spd: number; a: number }
interface Burst { x: number; y: number; life: number }

/**
 * Живой фон героя: ЭКГ, которую «перо» вычерчивает зубец за зубцом
 * (в пике R — резкий удар, хвост плавно затухает), скоростные «штрихи»
 * (ускоряются за курсором), кривая лактата с пульсирующей точкой порога.
 * Один rAF-цикл, пауза при скрытой вкладке.
 */
export default function PhysioCanvas({ className = '' }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cs = getComputedStyle(document.documentElement);
    const red = hexToRgb(cs.getPropertyValue('--red'), '255,71,87');
    const cyan = hexToRgb(cs.getPropertyValue('--cyan'), '56,217,255');
    const lime = hexToRgb(cs.getPropertyValue('--lime'), '163,255,63');
    const amber = hexToRgb(cs.getPropertyValue('--amber'), '255,178,36');

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const beatsAcross = 3;
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = performance.now();
    let sweep = 0;        // сколько линии уже «написано» пером, px
    let penX = 0;         // текущая позиция пера, px
    let time = 0;
    const streaks: Streak[] = [];
    const bursts: Burst[] = [];
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    const seed = () => {
      streaks.length = 0;
      const n = Math.max(24, Math.round(w / 16));
      for (let i = 0; i < n; i++) {
        streaks.push({
          x: Math.random() * w,
          y: Math.random() * h,
          len: 22 + Math.random() * 95,
          spd: 70 + Math.random() * 240,
          a: 0.05 + Math.random() * 0.18,
        });
      }
    };

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      if (reduced) frame(0, true);
    };

    const lacY = (p: number) => h * 0.96 - ((Math.exp(2.4 * p) - 1) / (Math.exp(2.4) - 1)) * h * 0.3;

    const frame = (dt: number, still = false) => {
      ctx.clearRect(0, 0, w, h);
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      const speedBoost = 0.35 + pointer.x * 1.9;
      time += dt;

      // Скоростные штрихи
      ctx.lineCap = 'round';
      for (const s of streaks) {
        if (!still) {
          s.x += s.spd * speedBoost * dt;
          if (s.x - s.len > w + 40) {
            s.x = -40;
            s.y = Math.random() * h;
          }
        }
        ctx.strokeStyle = `rgba(${cyan},${(s.a * (0.5 + speedBoost * 0.35)).toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(s.x - s.len, s.y);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
      }

      // Кривая лактата
      ctx.strokeStyle = `rgba(${lime},0.7)`;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 6) {
        const y = lacY(x / w);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      // Точка порога (≈68% интенсивности)
      const thX = w * 0.68;
      const thY = lacY(0.68);
      const pulse = 3.5 + Math.sin(time * 2.4) * 1.6;
      ctx.fillStyle = `rgba(${amber},0.95)`;
      ctx.beginPath();
      ctx.arc(thX, thY, pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = `rgba(${amber},0.28)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(thX, thY, pulse + 7, 0, Math.PI * 2);
      ctx.stroke();

      // ---------- ЭКГ: перо вычерчивает линию, хвост плавно затухает ----------
      const baseY = h * 0.42;
      const amp = h * 0.15;
      const beatPx = w / beatsAcross;       // ширина одного сердечного цикла
      const trailLen = w * 0.5;             // длина «хвоста» за пером (~1.5 зубца)
      const beatDur = 1.7 - pointer.y * 0.35; // с на зубец — заметно медленнее прежнего ритма

      const tOf = (x: number) => {
        const t = (x / beatPx) % 1;
        return t < 0 ? t + 1 : t;
      };
      const yOf = (x: number) => baseY - ecg(tOf(x)) * amp;

      const prevSweep = sweep;
      if (!still) {
        sweep += (beatPx / beatDur) * dt;
        penX = sweep % w;
      }

      /** Участок линии внутри одного «витка», затухающий позади пера. */
      const drawSeg = (xa: number, xb: number, base: number) => {
        if (xb - xa < 0.5) return;
        if (still) {
          ctx.strokeStyle = `rgba(${red},0.9)`;
        } else {
          const grad = ctx.createLinearGradient(xa, 0, xb, 0);
          const stops = 16;
          for (let i = 0; i <= stops; i++) {
            const x = xa + ((xb - xa) * i) / stops;
            const d = Math.max(0, (sweep - (base + x)) / trailLen); // насколько точка позади пера
            let a = Math.min(1, Math.max(0, 1 - d));
            a = a * a * (3 - 2 * a);                                // плавное затухание
            grad.addColorStop(i / stops, `rgba(${red},${(0.95 * a).toFixed(3)})`);
          }
          ctx.strokeStyle = grad;
        }
        ctx.beginPath();
        ctx.moveTo(xa, yOf(xa));
        for (let x = xa + 2; x < xb; x += 2) ctx.lineTo(x, yOf(x));
        ctx.lineTo(xb, yOf(xb));
        ctx.stroke();
      };

      ctx.lineWidth = 2;
      ctx.shadowColor = `rgba(${red},0.55)`;
      ctx.shadowBlur = 10;
      if (still) {
        drawSeg(0, w, 0);
      } else if (sweep > 0) {
        // хвост существует только там, где перо уже прошло
        let cs = Math.max(0, sweep - trailLen);
        while (cs < sweep - 0.5) {
          const base = Math.floor(cs / w) * w;
          const ce = Math.min(sweep, base + w);
          drawSeg(cs - base, ce - base, base);
          cs = ce;
        }
      }
      ctx.shadowBlur = 0;

      // Яркая голова пера
      if (!still) {
        const hy = yOf(penX - 0.01);
        const headGlow = ctx.createRadialGradient(penX, hy, 0, penX, hy, 16);
        headGlow.addColorStop(0, `rgba(${red},0.6)`);
        headGlow.addColorStop(1, `rgba(${red},0)`);
        ctx.fillStyle = headGlow;
        ctx.beginPath();
        ctx.arc(penX, hy, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(255,240,242,0.95)`;
        ctx.beginPath();
        ctx.arc(penX, hy, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Резкий «удар» в пике R: искра + расходящееся кольцо
      if (!still) {
        const peakT = 0.27;                   // положение R в цикле
        const prevU = prevSweep / beatPx;
        const curU = sweep / beatPx;
        for (let k = Math.max(0, Math.floor(prevU - peakT) + 1); k <= Math.floor(curU - peakT); k++) {
          const px = ((((k + peakT) * beatPx) % w) + w) % w;
          bursts.push({ x: px, y: baseY - amp, life: 0 });
        }
      }
      const peakY = baseY - amp;
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.life += dt / 0.85;                  // удар живёт ~0.85 с
        if (b.life > 1) {
          bursts.splice(i, 1);
          continue;
        }
        const k = b.life;
        const fade = (1 - k) * (1 - k);

        // яркая точка пика — «удар»
        ctx.fillStyle = `rgba(255,255,255,${(0.9 * fade).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(b.x, peakY, 2 + 2.4 * (1 - k), 0, Math.PI * 2);
        ctx.fill();

        // белая игла в момент удара
        if (k < 0.28) {
          const n = 1 - k / 0.28;
          ctx.strokeStyle = `rgba(255,255,255,${(0.9 * n).toFixed(3)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(b.x, peakY - 16 * n);
          ctx.lineTo(b.x, peakY + 10 * n);
          ctx.stroke();
        }

        // горячая вспышка
        const fl = ctx.createRadialGradient(b.x, peakY, 0, b.x, peakY, 24);
        fl.addColorStop(0, `rgba(255,255,255,${(0.65 * fade).toFixed(3)})`);
        fl.addColorStop(0.3, `rgba(${red},${(0.55 * fade).toFixed(3)})`);
        fl.addColorStop(1, `rgba(${red},0)`);
        ctx.fillStyle = fl;
        ctx.beginPath();
        ctx.arc(b.x, peakY, 24, 0, Math.PI * 2);
        ctx.fill();

        // расходящееся кольцо-ударная волна
        const rr = 5 + k * 44;
        ctx.strokeStyle = `rgba(${red},${(0.6 * fade).toFixed(3)})`;
        ctx.lineWidth = 1.4 + (1 - k) * 1.2;
        ctx.beginPath();
        ctx.arc(b.x, peakY, rr, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      frame(dt);
      raf = requestAnimationFrame(loop);
    };

    const onPointer = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      pointer.tx = Math.min(1, Math.max(0, (e.clientX - r.left) / Math.max(1, r.width)));
      pointer.ty = Math.min(1, Math.max(0, (e.clientY - r.top) / Math.max(1, r.height)));
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (!raf && !reduced) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    if (!reduced) {
      window.addEventListener('pointermove', onPointer, { passive: true });
      document.addEventListener('visibilitychange', onVisibility);
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [theme]);

  return (
    <div ref={wrapRef} className={className} aria-hidden="true">
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
    </div>
  );
}