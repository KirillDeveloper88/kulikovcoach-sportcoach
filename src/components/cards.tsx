import { useEffect, useId, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../core/i18n';
import type { Lang } from '../core/i18n';
import { useLockBody, useTilt } from '../core/hooks';
import type { Athlete, Discipline } from '../data/athletes';
import type { Article, Category } from '../data/articles';
import { IconArrowRight, IconClose } from './Icons';

/** ISO-дата (YYYY-MM-DD) парсится как локальная полночь: без сдвига на день назад в западных зонах. */
export function fmtDate(iso: string, lang: Lang) {
  const [y, m, d] = iso.split('-').map(Number);
  const date = Number.isFinite(y) && Number.isFinite(m) && Number.isFinite(d) ? new Date(y, m - 1, d) : new Date(iso);
  return date.toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/* ---------- Генеративный «лабораторный» портрет ---------- */
function glyphFor(d: Discipline) {
  if (d === 'skating') {
    return (
      <>
        <path d="M-84 30h128a28 28 0 0 0 28-28l-8-10" />
        <path d="M-84 6h58" strokeOpacity="0.55" strokeWidth="5" />
        <path d="M-84 -12h36" strokeOpacity="0.3" strokeWidth="5" />
      </>
    );
  }
  if (d === 'triathlon') {
    return (
      <>
        <circle cx="-36" cy="0" r="27" />
        <circle cx="0" cy="0" r="27" strokeOpacity="0.7" />
        <circle cx="36" cy="0" r="27" strokeOpacity="0.45" />
      </>
    );
  }
  return (
    <>
      <path d="M-92 0h184" />
      <rect x="-66" y="-24" width="13" height="48" rx="4" />
      <rect x="53" y="-24" width="13" height="48" rx="4" />
      <rect x="-44" y="-34" width="16" height="68" rx="4" />
      <rect x="28" y="-34" width="16" height="68" rx="4" />
    </>
  );
}

/** Один сердечный цикл для нижней телеметрии фото-арта (ширина — 152px). */
const ECG_BEAT = 'h20l6-6 6 12 6-6h14l5-3 5 3l6-18 7 26 6-12 5 4h66';
/**
 * 32px подводка + 4 цикла = ровно 640 единиц ширины viewBox — линия идёт от края до края.
 * Базовая линия на y=26, пики до y=8: выше амплитуда при той же высоте полосы.
 */
const ECG_PATH = `M0 26h32${ECG_BEAT.repeat(4)}`;

/** Файлы из public/ живут под base-путём сайта (GitHub Pages — /<repo>/). */
const publicUrl = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

/**
 * Фото спортсмена на «живом» фоне в стилистике спортивной лаборатории:
 * дышащие ауры, дрейфующая сетка, орбиты-датчики и радарный сектор.
 */
function AthletePhoto({ athlete, src }: { athlete: Athlete; src: string }) {
  const { L } = useI18n();
  const uid = useId().replace(/:/g, '');
  const disc = `hsl(${athlete.hue} 85% 60%)`;

  return (
    <div className="athlete-photo">
      <span className="ap-aura" aria-hidden="true" />
      <span className="ap-aura ap-aura-2" aria-hidden="true" />
      <span className="ap-grid" aria-hidden="true" />
      <div className="ap-stage">
        <svg className="ap-orbit" viewBox="0 0 400 480" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <circle
            className="spin-slower"
            cx="200" cy="228" r="164"
            fill="none" stroke="var(--cat)" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="2 14"
          />
          <circle
            className="spin-slow"
            cx="200" cy="228" r="126"
            fill="none" stroke={disc} strokeOpacity="0.34" strokeWidth="1.5" strokeDasharray="4 10"
          />
          <text
            x="26" y="70"
            fontFamily="var(--font-display)" fontWeight="900" fontSize="56"
            fill="none" stroke={disc} strokeOpacity="0.45" strokeWidth="1.3"
          >
            {athlete.number}
          </text>
        </svg>
        <span className="ap-sweep" aria-hidden="true" />
        <img className="athlete-img" src={src} alt={L(athlete.name)} loading="lazy" />
        <svg className="ap-scan" viewBox="0 0 400 480" preserveAspectRatio="none" aria-hidden="true">
          <rect className="art-scan" x="0" y="0" width="400" height="2.5" fill={disc} opacity="0.35" />
        </svg>
      </div>
      <svg className="ap-ecg" viewBox="0 0 640 34" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={`apw-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--blue)" />
            <stop offset="0.5" stopColor={disc} />
            <stop offset="1" stopColor="var(--magenta)" />
          </linearGradient>
        </defs>
        <path pathLength={1} style={{ stroke: `url(#apw-${uid})` }} d={ECG_PATH} />
      </svg>
    </div>
  );
}

export function AthleteArt({ athlete }: { athlete: Athlete }) {
  const { L } = useI18n();
  const uid = useId().replace(/:/g, '');
  if (athlete.photo) {
    return <AthletePhoto athlete={athlete} src={publicUrl(athlete.photo)} />;
  }
  const hue = athlete.hue;
  const disc = `hsl(${hue} 85% 60%)`;

  return (
    <svg className="athlete-art" viewBox="0 0 400 480" role="img" aria-label={L(athlete.name)}>
      <defs>
        <radialGradient id={`ag-${athlete.id}-${uid}`} cx="50%" cy="42%" r="62%">
          <stop offset="0%" stopColor={disc} stopOpacity="0.3" />
          <stop offset="100%" stopColor={disc} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="480" fill="var(--bg2)" />
      {[80, 160, 240, 320, 400].map((y) => (
        <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="var(--line)" strokeWidth="1" />
      ))}
      <rect width="400" height="480" fill={`url(#ag-${athlete.id}-${uid})`} />
      <circle className="spin-slow" cx="200" cy="222" r="118" fill="none" stroke={disc} strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 10" />
      <circle className="spin-slower" cx="200" cy="222" r="150" fill="none" stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="2 14" />
      <g transform="translate(200 222)" stroke={disc} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {glyphFor(athlete.discipline)}
      </g>
      <text x="26" y="70" fontFamily="var(--font-display)" fontWeight="900" fontSize="56" fill="none" stroke={disc} strokeOpacity="0.55" strokeWidth="1.3">
        {athlete.number}
      </text>
      <text x="26" y="444" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="2" fill="var(--ink-faint)">
        {athlete.distances.join(' · ')}
      </text>
      <text x="374" y="444" textAnchor="end" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="2" fill={disc}>
        kulikoVcoach
      </text>
      <rect className="art-scan" x="0" y="0" width="400" height="3" fill={disc} opacity="0.4" />
    </svg>
  );
}

/* ---------- Карточка спортсмена ---------- */
export function AthleteCard({ athlete, onOpen }: { athlete: Athlete; onOpen?: () => void }) {
  const { t, L } = useI18n();
  const tiltRef = useTilt<HTMLElement>(6);
  const interactive = Boolean(onOpen);

  return (
    <article
      ref={tiltRef}
      className="athlete-card tilt"
      style={{ ['--cat' as string]: `hsl(${athlete.hue} 85% 60%)` }}
      onClick={onOpen}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpen?.();
              }
            }
          : undefined
      }
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      data-cursor
    >
      <div className="tilt-glare" aria-hidden="true" />
      <div className="athlete-cover">
        <AthleteArt athlete={athlete} />
      </div>
      <div className="athlete-info">
        <span className="athlete-num mono">{athlete.number} · {t(`cat.${athlete.discipline}`)}</span>
        <h3 className="h3">{L(athlete.name)}</h3>
        <p className="athlete-title">{L(athlete.title)}</p>
        <div className="athlete-dist">
          {athlete.distances.map((d) => <span key={d} className="tag">{d}</span>)}
        </div>
        <span className="btn-read">
          {t('athlete.read')} <IconArrowRight size={16} />
        </span>
      </div>
    </article>
  );
}

/* ---------- Модалка с историей ---------- */
export function AthleteModal({
  athlete,
  onClose,
  onNav,
}: {
  athlete: Athlete;
  onClose: () => void;
  onNav: (dir: 1 | -1) => void;
}) {
  const { t, L } = useI18n();
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useLockBody(true);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowRight') onNav(1);
      if (e.key === 'ArrowLeft') onNav(-1);
      if (e.key !== 'Tab') return;

      // Focus trap: Tab не должен уходить за пределы диалога
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && (active === first || !dialog.contains(active))) {
        e.preventDefault();
        last.focus();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      previous?.focus?.();
    };
  }, [onClose, onNav]);

  const story = L(athlete.story);

  return (
    <div className="am-scrim" onClick={onClose}>
      <div
        ref={dialogRef}
        className={`athlete-modal cat-${athlete.discipline}`}
        role="dialog"
        aria-modal="true"
        aria-label={L(athlete.name)}
        style={{ ['--cat' as string]: `hsl(${athlete.hue} 85% 60%)` }}
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} className="icon-btn am-close" onClick={onClose} aria-label={t('athlete.close')}>
          <IconClose size={18} />
        </button>

        <div className="am-side">
          <AthleteArt athlete={athlete} />
        </div>

        <div className="am-body">
          <header>
            <span className="athlete-num mono">{athlete.number} · {t(`cat.${athlete.discipline}`)}</span>
            <h2 className="h2">{L(athlete.name)}</h2>
            <p className="am-title">{L(athlete.title)}</p>
            <span className="badge">{L(athlete.achievement)}</span>
          </header>

          <div>
            <h4 className="am-sub">{t('athlete.records')}</h4>
            <div className="am-stats">
              {athlete.stats.map((s) => (
                <div key={L(s.label)} className="am-stat">
                  <span className="as-value">{typeof s.value === 'string' ? s.value : L(s.value)}</span>
                  <span className="as-label">{L(s.label)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="am-story">
            {story.map((p, i) => <p key={i}>{p}</p>)}
          </div>

          <div className="am-foot">
            <button className="btn btn-ghost btn-sm" onClick={() => onNav(-1)}>
              <IconArrowRight size={15} style={{ transform: 'rotate(180deg)' }} /> {t('article.prev')}
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => onNav(1)}>
              {t('athlete.next')} <IconArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Обложка статьи по категории ---------- */
function CoverArt({ category }: { category: Category }) {
  if (category === 'method') {
    return (
      <svg viewBox="0 0 400 225" preserveAspectRatio="none" aria-hidden="true">
        <rect width="400" height="225" fill="color-mix(in srgb, var(--cat) 7%, var(--bg1))" />
        {[45, 90, 135, 180].map((y) => <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="var(--grid-line)" />)}
        <path d="M0 150 C60 150 60 120 100 118 S 170 150 210 128 260 60 300 58 380 40 400 38" fill="none" stroke="var(--cat)" strokeWidth="2.5" />
        <path d="M0 170 h70l8-8 8 16 8-8h60l6-5 6 10 8-20 8 28 8-15 6 7h110" fill="none" stroke="var(--cat)" strokeOpacity="0.45" strokeWidth="1.6" />
        <circle cx="300" cy="58" r="5" fill="var(--cat)" />
      </svg>
    );
  }
  if (category === 'skating') {
    return (
      <svg viewBox="0 0 400 225" preserveAspectRatio="none" aria-hidden="true">
        <rect width="400" height="225" fill="color-mix(in srgb, var(--cat) 7%, var(--bg1))" />
        {[46, 78, 110, 142].map((r, i) => (
          <ellipse key={r} cx="200" cy="245" rx={r * 2.4} ry={r} fill="none" stroke="var(--cat)" strokeOpacity={0.85 - i * 0.18} strokeWidth="2" />
        ))}
        <circle cx="316" cy="92" r="6" fill="var(--cat)" />
        <path d="M316 92l26-18" stroke="var(--cat)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (category === 'triathlon') {
    return (
      <svg viewBox="0 0 400 225" preserveAspectRatio="none" aria-hidden="true">
        <rect width="400" height="225" fill="color-mix(in srgb, var(--cat) 7%, var(--bg1))" />
        <path d="M0 130 q25 -34 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="var(--cat)" strokeWidth="2.5" />
        <path d="M0 110 q25 -22 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="var(--cyan)" strokeWidth="2" strokeOpacity="0.8" />
        <path d="M0 152 q25 -26 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" fill="none" stroke="var(--amber)" strokeWidth="2" strokeOpacity="0.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 400 225" preserveAspectRatio="none" aria-hidden="true">
      <rect width="400" height="225" fill="color-mix(in srgb, var(--cat) 7%, var(--bg1))" />
      {[{ x: 60, h: 40 }, { x: 110, h: 62 }, { x: 160, h: 84 }, { x: 210, h: 108 }, { x: 260, h: 130 }, { x: 310, h: 152 }].map((b) => (
        <rect key={b.x} x={b.x} y={195 - b.h} width="26" height={b.h} rx="5" fill="var(--cat)" fillOpacity="0.55" />
      ))}
      <path d="M50 165 L350 55" stroke="var(--cat)" strokeWidth="2" strokeDasharray="6 7" />
    </svg>
  );
}

/* ---------- Карточка статьи ---------- */
export function ArticleCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  const { t, L, lang } = useI18n();
  const tags = L(article.tags);

  return (
    <Link to={`/blog/${article.slug}`} className={`article-card cat-${article.category} ${featured ? 'is-featured' : ''}`.trim()}>
      <div className="ac-cover">
        <CoverArt category={article.category} />
        <span className="tag ac-cat">{t(`cat.${article.category}`)}</span>
      </div>
      <div className="ac-body">
        <div className="ac-meta mono">
          <span>{fmtDate(article.date, lang)}</span>
          <span>·</span>
          <span>{article.readMin} {t('blog.min')}</span>
        </div>
        <h3 className="ac-title">{L(article.title)}</h3>
        {!featured && <p className="ac-ex">{L(article.excerpt)}</p>}
        {featured && <p className="ac-ex ac-ex-full">{L(article.excerpt)}</p>}
        <div className="ac-tags">
          {tags.slice(0, 3).map((tag) => <span key={tag} className="tag">{tag}</span>)}
        </div>
        <span className="btn-read">
          {t('blog.title') === 'Sport Science' ? 'Sport Science' : ''}{' '}
          <IconArrowRight size={15} />
        </span>
      </div>
    </Link>
  );
}