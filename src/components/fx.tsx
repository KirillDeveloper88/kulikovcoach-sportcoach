import { useId } from 'react';
import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useI18n } from '../core/i18n';
import { useCountUp, useInView, useMagnetic } from '../core/hooks';

/* ---------- Scroll reveal ---------- */
export function Reveal({
  children,
  className = '',
  id,
  variant = 'up',
  delay = 0,
  as: Tag = 'div',
}: {
  children?: ReactNode;
  className?: string;
  id?: string;
  variant?: 'up' | 'left' | 'right' | 'zoom' | 'blur';
  delay?: number;
  as?: ElementType;
}) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      id={id}
      data-reveal={variant}
      className={`${className} ${inView ? 'is-in' : ''}`.trim()}
      style={{ '--d': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/* ---------- Появление заголовка ---------- */
/**
 * Текст заголовка выводится сразу настоящим — без «шума» из случайных
 * символов. Плавное появление делает CSS на .hero-line.
 */
export function ScrambleText({ text, className = '' }: { text: string; className?: string }) {
  return <span className={className}>{text}</span>;
}

/* ---------- Счётчик ---------- */
export function Counter({
  to,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
  duration = 1700,
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  duration?: number;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>();
  const val = useCountUp(to, inView, duration);
  const { lang } = useI18n();
  const text = val.toLocaleString(lang === 'ru' ? 'ru-RU' : 'en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return (
    <span ref={ref} className={className}>
      {prefix}
      {text}
      {suffix}
    </span>
  );
}

/* ---------- Бегущая строка метрик ---------- */
export function Marquee({ children, speed = 36, className = '' }: { children: ReactNode; speed?: number; className?: string }) {
  return (
    <div className={`marquee ${className}`.trim()}>
      <div className="marquee-track" style={{ '--speed': `${speed}s` } as CSSProperties}>
        <div className="marquee-half">{children}</div>
        <div className="marquee-half" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}

/* ---------- ЭКГ-разделитель ---------- */
/** Один сердечный цикл: ровный участок, QRS-блок, T-зубец, R-пик. Ширина — 152px. */
const ECG_BEAT = 'h20l6-6 6 12 6-6h14l5-3 5 3l6-18 7 26 6-12 5 4h66';
/** 32px подводка + 4 цикла = ровно 640 единиц ширины viewBox. */
const ECG_PATH = `M0 22h32${ECG_BEAT.repeat(4)}`;

export function ECGDivider({ className = '' }: { className?: string }) {
  const gid = useId().replace(/:/g, '');
  return (
    <div className={`ecg-wrap ${className}`.trim()} aria-hidden="true">
      <svg className="ecg-line" viewBox="0 0 640 44" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`ecg-${gid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--blue)" />
            <stop offset="0.5" stopColor="var(--cyan)" />
            <stop offset="1" stopColor="var(--magenta)" />
          </linearGradient>
        </defs>
        <path
          pathLength={1}
          style={{ stroke: `url(#ecg-${gid})` }}
          d={ECG_PATH}
        />
      </svg>
    </div>
  );
}

/* ---------- Заголовок секции ---------- */
export function SectionHead({
  kicker,
  title,
  lead,
  className = '',
}: {
  kicker: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`section-head ${className}`.trim()}>
      <Reveal>
        <p className="kicker">
          <span className="pulse-dot" />
          {kicker}
        </p>
      </Reveal>
      <Reveal delay={90}>
        <h2 className="h2">{title}</h2>
      </Reveal>
      {lead && (
        <Reveal delay={180}>
          <p className="lead">{lead}</p>
        </Reveal>
      )}
    </div>
  );
}

/* ---------- Магнитная обёртка ---------- */
export function Magnetic({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useMagnetic<HTMLDivElement>(0.32);
  return (
    <div
      ref={ref}
      className={`magnetic ${className}`.trim()}
      style={{ transform: 'translate(var(--mx, 0px), var(--my, 0px))', transition: 'transform 0.3s cubic-bezier(0.22,1,0.36,1)' }}
    >
      {children}
    </div>
  );
}