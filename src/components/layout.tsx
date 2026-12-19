import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useI18n } from '../core/i18n';
import type { Lang } from '../core/i18n';
import { useTheme } from '../core/theme';
import { useLockBody, useScrollProgress } from '../core/hooks';
import { SITE } from '../data/site';
import {
  IconChevronDown,
  IconClose,
  IconMail,
  IconMenu,
  IconMoon,
  IconPulse,
  IconSun,
  IconTelegram,
  IconWhatsapp,
} from './Icons';

/* ---------- Навигация ---------- */
export function Navbar() {
  const { t, lang, setLang } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const progress = useScrollProgress();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useLockBody(open);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const goContact = () => {
    setOpen(false);
    if (location.pathname !== '/') navigate('/', { state: { scrollTo: 'contact' } });
    else document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const links = [
    { to: '/', key: 'nav.home', end: true },
    { to: '/about', key: 'nav.about' },
    { to: '/athletes', key: 'nav.athletes' },
    { to: '/blog', key: 'nav.blog' },
  ];

  return (
    <>
      <header className={`nav ${scrolled || open ? 'is-scrolled' : ''}`.trim()}>
        <div className="nav-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
        <div className="nav-inner container">
          <Link to="/" className="nav-logo" aria-label="kulikoVcoach">
            <span className="nav-logo-mark"><IconPulse size={15} /></span>
            <span className="nav-logo-text">kuliko<span className="logo-v">V</span>coach</span>
          </Link>

          <nav className="nav-links" aria-label="Main">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`.trim()}>
                {t(l.key)}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <div className="lang-switch" role="group" aria-label={t('lang.aria')}>
              {(['ru', 'en'] as Lang[]).map((l) => (
                <button key={l} className={`lang-btn ${lang === l ? 'active' : ''}`} onClick={() => setLang(l)} aria-pressed={lang === l}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>

            <button className="icon-btn theme-toggle" onClick={toggleTheme} aria-label={theme === 'dark' ? t('theme.toLight') : t('theme.toDark')}>
              {theme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
            </button>

            <button className="btn btn-primary btn-sm nav-cta" onClick={goContact}>{t('nav.cta')}</button>

            <button
              className="icon-btn burger"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? t('menu.aria.close') : t('menu.aria.open')}
            >
              {open ? <IconClose size={20} /> : <IconMenu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${open ? 'open' : ''}`.trim()} inert={!open}>
        <nav className="mm-links" aria-label="Mobile">
          {links.map((l, i) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => `mm-link ${isActive ? 'active' : ''}`.trim()}
              style={{ transitionDelay: open ? `${0.06 + i * 0.05}s` : '0s' }}
              onClick={() => setOpen(false)}
            >
              {t(l.key)}
            </NavLink>
          ))}
          <button className="mm-link mm-cta" onClick={goContact} style={{ transitionDelay: open ? '0.26s' : '0s' }}>
            {t('nav.contact')}
          </button>
        </nav>
        <div className="mm-meta" style={{ transitionDelay: open ? '0.34s' : '0s' }}>
          <a href={`mailto:${SITE.email}`}><IconMail size={16} /> {SITE.email}</a>
          <a href={SITE.telegramUrl} target="_blank" rel="noreferrer"><IconTelegram size={16} /> @{SITE.telegramUser}</a>
        </div>
      </div>
    </>
  );
}

/* ---------- Кастомный курсор ---------- */
export function Cursor() {
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    document.body.append(dot, ring);

    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.left = `${x}px`;
      dot.style.top = `${y}px`;
      const target = e.target as Element | null;
      ring.classList.toggle('is-hover', !!target?.closest?.('a, button, input, textarea, select, .athlete-card, [data-cursor]'));
    };
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      dot.remove();
      ring.remove();
    };
  }, []);
  return null;
}

/* ---------- Наверх (с кольцом прогресса) ---------- */
export function BackTop() {
  const { t } = useI18n();
  const p = useScrollProgress();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const C = 2 * Math.PI * 22;
  return (
    <button className={`backtop ${show ? 'show' : ''}`} aria-label={t('backtop.aria')} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
        <defs>
          <linearGradient id="btGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--blue)" />
            <stop offset="1" stopColor="var(--cyan)" />
          </linearGradient>
        </defs>
        <circle cx="26" cy="26" r="22" stroke="var(--line)" strokeWidth="2" fill="none" />
        <circle
          cx="26" cy="26" r="22" stroke="url(#btGrad)" strokeWidth="2.5" fill="none" strokeLinecap="round"
          strokeDasharray={C} strokeDashoffset={C * (1 - p)} transform="rotate(-90 26 26)"
        />
      </svg>
      <span className="backtop-arrow"><IconChevronDown size={18} style={{ transform: 'rotate(180deg)' }} /></span>
    </button>
  );
}

/* ---------- Футер ---------- */
export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();
  const cats = [
    { key: 'cat.method', cat: 'method' },
    { key: 'cat.skating', cat: 'skating' },
    { key: 'cat.triathlon', cat: 'triathlon' },
    { key: 'cat.strength', cat: 'strength' },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="nav-logo" aria-label="kulikoVcoach">
              <span className="nav-logo-mark"><IconPulse size={15} /></span>
              <span className="nav-logo-text">kuliko<span className="logo-v">V</span>coach</span>
            </Link>
            <p className="footer-tag">{t('footer.tag')}</p>
          </div>

          <div className="footer-col">
            <h4>{t('footer.site')}</h4>
            <ul>
              <li><Link to="/">{t('nav.home')}</Link></li>
              <li><Link to="/about">{t('nav.about')}</Link></li>
              <li><Link to="/athletes">{t('nav.athletes')}</Link></li>
              <li><Link to="/blog">{t('nav.blog')}</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t('footer.cats')}</h4>
            <ul>
              {cats.map((c) => (
                <li key={c.cat}><Link to={`/blog?cat=${c.cat}`}>{t(c.key)}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t('footer.contacts')}</h4>
            <ul>
              <li><a href={`mailto:${SITE.email}`}><IconMail size={15} /> {SITE.email}</a></li>
              <li><a href={SITE.telegramUrl} target="_blank" rel="noreferrer"><IconTelegram size={15} /> @{SITE.telegramUser}</a></li>
              <li><a href={SITE.whatsappUrl} target="_blank" rel="noreferrer"><IconWhatsapp size={15} /> WhatsApp</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} kulikoVcoach. {t('footer.rights')}</span>
          <span className="footer-made">{t('footer.made')}</span>
        </div>
      </div>
    </footer>
  );
}