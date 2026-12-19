import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useI18n, usePageTitle } from '../core/i18n';
import { usePrefersReducedMotion } from '../core/hooks';
import { useToast } from '../core/toast';
import { SITE } from '../data/site';
import { ARTICLES } from '../data/articles';
import { ATHLETES } from '../data/athletes';
import PhysioCanvas from '../components/PhysioCanvas';
import Lab from '../components/Lab';
import { Counter, ECGDivider, Magnetic, Marquee, Reveal, ScrambleText, SectionHead } from '../components/fx';
import { AthleteCard } from '../components/cards';
import { ArticleCard } from '../components/cards';
import {
  IconBarbell, IconBike, IconChevronDown, IconFlask, IconMail, IconSkate, IconTelegram, IconWhatsapp,
} from '../components/Icons';

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const rand = (a: number, b: number) => a + Math.random() * (b - a);

function LiveMetrics() {
  const { t } = useI18n();
  const reduced = usePrefersReducedMotion();
  const [m, setM] = useState({ hr: 142, lac: 2.1, pwr: 312, spd: 12.4 });

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setM((s) => ({
        hr: clamp(Math.round(s.hr + rand(-3, 3)), 128, 168),
        lac: clamp(+(s.lac + rand(-0.12, 0.12)).toFixed(1), 1.6, 2.9),
        pwr: clamp(Math.round(s.pwr + rand(-14, 14)), 260, 385),
        spd: clamp(+(s.spd + rand(-0.25, 0.25)).toFixed(1), 11.2, 13.6),
      }));
    }, 1400);
    return () => window.clearInterval(id);
  }, [reduced]);

  const chips = [
    { k: t('hero.hr'), v: String(m.hr), u: t('hero.hrUnit'), c: 'var(--red)' },
    { k: t('hero.lac'), v: m.lac.toFixed(1), u: t('hero.lacUnit'), c: 'var(--amber)' },
    { k: t('hero.pwr'), v: String(m.pwr), u: t('hero.pwrUnit'), c: 'var(--lime)' },
    { k: t('hero.spd'), v: m.spd.toFixed(1), u: t('hero.spdUnit'), c: 'var(--cyan)' },
  ];

  return (
    <div className="hero-metrics">
      {chips.map((chip, i) => (
        <div key={chip.k} className="metric-chip float-chip" style={{ ['--mc' as string]: chip.c, animationDelay: `${i * 0.8}s` }}>
          <span className="metric-label mono">{chip.k}</span>
          <span className="metric-value">
            {chip.v}<span className="unit"> {chip.u}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  const { t, lang } = useI18n();
  const toast = useToast();
  const location = useLocation();
  usePageTitle();

  /* Прокрутка к контактам после навигации с других страниц */
  useEffect(() => {
    const st = location.state as { scrollTo?: string } | null;
    if (st?.scrollTo === 'contact') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState({}, '');
    }
  }, [location.state]);

  /* Форма заявки → почтовый клиент */
  const [name, setName] = useState('');
  const [sport, setSport] = useState('skating');
  const [goal, setGoal] = useState('');
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `${lang === 'ru' ? 'Заявка с сайта' : 'Website request'} — ${name}`;
    const body = `${name}\n${t(`form.opt.${sport === 'tri' ? 'tri' : sport}`)}\n\n${goal}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast.push(t('toast.mailOpened'));
  };

  const ticker: Array<[string, string]> =
    lang === 'ru'
      ? [
          ['VO₂max', '62 мл/кг/мин'], ['ЛАКТАТ · ПАНО', '4.0 ммоль/л'], ['ЧСС', '142 уд/мин'],
          ['МОЩНОСТЬ', '312 Вт'], ['СКОРОСТЬ', '12.4 м/с'], ['VBT', '0.75 м/с'],
          ['TSB', '+12'], ['FTP', '270 Вт'], ['БЕГ · ПОРОГ', '4:30 /км'], ['СЕКТОР 100 М', '9.8 с'],
        ]
      : [
          ['VO₂max', '62 ml/kg/min'], ['LACTATE · OBLA', '4.0 mmol/L'], ['HR', '142 bpm'],
          ['POWER', '312 W'], ['SPEED', '12.4 m/s'], ['VBT', '0.75 m/s'],
          ['TSB', '+12'], ['FTP', '270 W'], ['RUN · THRESHOLD', '4:30 /km'], ['100 M SPLIT', '9.8 s'],
        ];

  const services = [
    { cls: 'cat-skating', icon: <IconSkate size={26} />, p: 's1' },
    { cls: 'cat-triathlon', icon: <IconBike size={26} />, p: 's2' },
    { cls: 'cat-strength', icon: <IconBarbell size={26} />, p: 's3' },
    { cls: 'cat-method', icon: <IconFlask size={26} />, p: 's4' },
  ];

  const latest = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="aurora" aria-hidden="true">
          <div className="aurora-blob b1" /><div className="aurora-blob b2" /><div className="aurora-blob b3" />
        </div>
        <div className="grid-bg" aria-hidden="true" />
        <PhysioCanvas className="hero-canvas" />

        <div className="container hero-content">
          <Reveal>
            <p className="kicker hero-kicker"><span className="pulse-dot" />{t('hero.kicker')}</p>
          </Reveal>
          <h1 className="h1 hero-title">
            <span className="hero-line"><ScrambleText text={t('hero.t1')} /></span>
            <span className="hero-line hero-line-2 grad-text"><ScrambleText text={t('hero.t2')} /></span>
          </h1>
          <Reveal delay={220}>
            <p className="lead hero-lead">{t('hero.lead')}</p>
          </Reveal>
          <Reveal delay={320}>
            <div className="hero-ctas">
              <Magnetic>
                <Link to="/blog" className="btn btn-ghost">{t('hero.cta2')}</Link>
              </Magnetic>
              <Magnetic>
                <button
                  className="btn btn-primary"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  {t('hero.cta1')}
                </button>
              </Magnetic>
            </div>
          </Reveal>
          <Reveal delay={420}>
            <span className="badge hero-badge"><span className="pulse-dot" />{t('stats.badge')}</span>
          </Reveal>
          <Reveal delay={520}>
            <LiveMetrics />
          </Reveal>
        </div>

        <button className="hero-scroll" onClick={() => document.getElementById('stats')?.scrollIntoView({ behavior: 'smooth' })}>
          <span className="mono">{t('hero.scroll')}</span>
          <IconChevronDown size={18} />
        </button>
      </section>

      {/* ТИКЕР МЕТРИК */}
      <Marquee speed={38}>
        {ticker.map(([k, v]) => (
          <span key={k} className="marquee-item"><b>{k}</b> {v} <i>◆</i></span>
        ))}
      </Marquee>

      {/* ЦИФРЫ */}
      <section className="section stats-band" id="stats">
        <div className="container">
          <div className="stats-grid">
            {[
              { to: 30, label: t('stat1.l'), c: 'var(--cyan)' },
              { to: 18, label: t('stat2.l'), c: 'var(--blue)' },
              { to: 5, suffix: '+', label: t('stat3.l'), c: 'var(--magenta)' },
              { to: 3000, label: t('stat4.l'), c: 'var(--lime)' },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 110} className="stat-card card" as="div">
                <span className="stat-value" style={{ ['--sc' as string]: s.c }}>
                  <Counter to={s.to} suffix={s.suffix ?? ''} />
                </span>
                <span className="stat-label mono">{s.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* НАПРАВЛЕНИЯ */}
      <section className="section" id="services">
        <div className="container">
          <SectionHead kicker={t('services.kicker')} title={t('services.title')} lead={t('services.lead')} />
          <div className="services-grid">
            {services.map((s, i) => (
              <Reveal key={s.p} delay={i * 110} className={`${s.cls} service-card card card-glow`}>
                <div className="service-icon">{s.icon}</div>
                <h3 className="h3">{t(`${s.p}.t`)}</h3>
                <p className="muted">{t(`${s.p}.d`)}</p>
                <ul className="service-list">
                  {[1, 2, 3, 4].map((n) => <li key={n}>{t(`${s.p}.b${n}`)}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ЛАБОРАТОРИЯ */}
      <section className="section lab-section">
        <div className="container">
          <SectionHead kicker={t('lab.kicker')} title={t('lab.title')} lead={t('lab.lead')} />
          <Reveal variant="zoom"><Lab /></Reveal>
        </div>
      </section>

      {/* МЕТОД */}
      <section className="section">
        <div className="container">
          <SectionHead kicker={t('method.kicker')} title={t('method.title')} />
          <div className="steps">
            {[1, 2, 3, 4].map((n, i) => (
              <Reveal key={n} delay={i * 130} className="step card">
                <span className="step-num mono">0{n}</span>
                <h3 className="h3">{t(`m${n}.t`)}</h3>
                <p className="muted">{t(`m${n}.d`)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

            {/* СПОРТСМЕНЫ */}
      <section className="section team-teaser">
        <div className="container">
          <SectionHead kicker={t('team.kicker')} title={t('team.title')} />
          <div className="athletes-grid athletes-grid-3">
            {ATHLETES.slice(0, 3).map((a, i) => (
              <Reveal key={a.id} delay={i * 120}>
                <Link to="/athletes" className="teaser-link">
                  <AthleteCard athlete={a} />
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <Link to="/athletes" className="btn btn-ghost teaser-cta">{t('team.all')}</Link>
          </Reveal>
        </div>
      </section>

      {/* БЛОГ */}
      <section className="section news-teaser">
        <div className="container">
          <SectionHead kicker={t('news.kicker')} title={t('news.title')} />
          <div className="articles-grid">
            {latest.map((a, i) => (
              <Reveal key={a.slug} delay={i * 120}>
                <ArticleCard article={a} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <Link to="/blog" className="btn btn-ghost teaser-cta">{t('news.all')}</Link>
          </Reveal>
        </div>
      </section>

      {/* ЦИТАТА */}
      <section className="quote-band">
        <div className="container">
          <ECGDivider />
          <Reveal variant="blur">
            <p className="quote-text">«{t('quote.text')}»</p>
          </Reveal>
          <Reveal delay={140}>
            <p className="quote-author mono">— {t('quote.author')}</p>
          </Reveal>
        </div>
      </section>

      {/* КОНТАКТЫ */}
      <section className="section contact" id="contact">
        <div className="container">
          <SectionHead kicker={t('contact.kicker')} title={t('contact.title')} lead={t('contact.lead')} />
          <div className="contact-grid">
            <Reveal className="contact-links" variant="left">
              <a className="contact-link" href={`mailto:${SITE.email}`}>
                <IconMail size={20} />
                <span><span className="cl-label mono">Email</span><span className="cl-value">{SITE.email}</span></span>
              </a>
              <a className="contact-link" href={SITE.telegramUrl} target="_blank" rel="noreferrer">
                <IconTelegram size={20} />
                <span><span className="cl-label mono">Telegram</span><span className="cl-value">@{SITE.telegramUser}</span></span>
              </a>
              <a className="contact-link" href={SITE.whatsappUrl} target="_blank" rel="noreferrer">
                <IconWhatsapp size={20} />
                <span><span className="cl-label mono">WhatsApp</span><span className="cl-value">{lang === 'ru' ? 'Написать в мессенджер' : 'Message me'}</span></span>
              </a>
              <p className="contact-or mono">{t('contact.or')}</p>
            </Reveal>

            <Reveal variant="right">
              <form className="contact-form" onSubmit={onSubmit}>
                <div className="field">
                  <label htmlFor="f-name">{t('form.name')}</label>
                  <input id="f-name" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('form.namePh')} required />
                </div>
                <div className="field">
                  <label htmlFor="f-sport">{t('form.sport')}</label>
                  <div className="select-wrap">
                    <select id="f-sport" className="select" value={sport} onChange={(e) => setSport(e.target.value)}>
                      <option value="skating">{t('form.opt.skating')}</option>
                      <option value="tri">{t('form.opt.tri')}</option>
                      <option value="strength">{t('form.opt.strength')}</option>
                      <option value="other">{t('form.opt.other')}</option>
                    </select>
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="f-goal">{t('form.goal')}</label>
                  <textarea id="f-goal" className="textarea" value={goal} onChange={(e) => setGoal(e.target.value)} placeholder={t('form.goalPh')} required />
                </div>
                <button type="submit" className="btn btn-primary btn-block">{t('form.send')}</button>
                <p className="form-hint mono">{t('form.hint')}</p>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}