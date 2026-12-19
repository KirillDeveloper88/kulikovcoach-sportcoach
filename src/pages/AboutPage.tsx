import { useNavigate } from 'react-router-dom';
import { useI18n, usePageTitle } from '../core/i18n';
import { ECGDivider, Magnetic, Reveal, SectionHead } from '../components/fx';
import { IconChart, IconCheck, IconDrop, IconFlask, IconGauge, IconHeart, IconPulse, IconTimer } from '../components/Icons';

export default function AboutPage() {
  const { t } = useI18n();
  const navigate = useNavigate();
  usePageTitle(t('nav.about'));

  const TL = [
    { y: '1996', k: 'tl1' },
    { y: '2008', k: 'tl2' },
    { y: '✦', k: 'tl3' },
    { y: '✦', k: 'tl4' },
    { y: '2026', k: 'tl5' },
  ];

  const tools = [
    { icon: <IconDrop size={24} />, k: 't1', cls: 'cat-triathlon' },
    { icon: <IconGauge size={24} />, k: 't2', cls: 'cat-strength' },
    { icon: <IconFlask size={24} />, k: 't3', cls: 'cat-skating' },
    { icon: <IconChart size={24} />, k: 't4', cls: 'cat-method' },
  ];

  const principles = [
    { icon: <IconChart size={22} />, k: 'pr1', cls: 'cat-method' },
    { icon: <IconGauge size={22} />, k: 'pr2', cls: 'cat-strength' },
    { icon: <IconTimer size={22} />, k: 'pr3', cls: 'cat-skating' },
    { icon: <IconHeart size={22} />, k: 'pr4', cls: 'cat-triathlon' },
  ];

  const goContact = () => navigate('/', { state: { scrollTo: 'contact' } });

  return (
    <>
      <section className="about-hero">
        <div className="aurora" aria-hidden="true"><div className="aurora-blob b1" /><div className="aurora-blob b3" /></div>
        <div className="grid-bg" aria-hidden="true" />
        <div className="container about-grid">
          <div>
            <Reveal>
              <p className="kicker"><span className="pulse-dot" />{t('about.kicker')}</p>
            </Reveal>
            <Reveal delay={90}>
              <h1 className="h1">{t('about.title')}</h1>
            </Reveal>
            <Reveal delay={180}>
              <span className="badge about-badge">{t('stats.badge')}</span>
            </Reveal>
            {['about.p1', 'about.p2', 'about.p3'].map((k, i) => (
              <Reveal key={k} delay={240 + i * 90}>
                <p className="lead about-p">{t(k)}</p>
              </Reveal>
            ))}
            <Reveal delay={520}>
              <Magnetic><button className="btn btn-primary" onClick={goContact}>{t('about.cta')}</button></Magnetic>
            </Reveal>
          </div>

          <Reveal variant="zoom" delay={200} className="coach-card">
            <svg className="coach-rings" viewBox="0 0 300 300" aria-hidden="true">
              <circle className="spin-slow" cx="150" cy="150" r="126" fill="none" stroke="var(--cyan)" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="4 10" />
              <circle className="spin-slower" cx="150" cy="150" r="100" fill="none" stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="2 12" />
              <circle cx="150" cy="150" r="72" fill="color-mix(in srgb, var(--blue) 14%, transparent)" stroke="var(--line-strong)" />
            </svg>
            <span className="coach-mono">KV</span>
            <span className="coach-role mono">{t('footer.tag')}</span>
            <span className="coach-pulse"><IconPulse size={22} /></span>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead kicker={t('about.kicker')} title={t('about.journey')} />
          <div className="timeline">
            {TL.map((item, i) => (
              <Reveal key={item.k} delay={i * 100} className="tl-item">
                <span className="tl-dot" aria-hidden="true" />
                <span className="tl-year mono">{item.y}</span>
                <h3 className="h3">{t(`${item.k}.t`)}</h3>
                <p className="muted">{t(`${item.k}.d`)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ECGDivider className="container" />

      <section className="section">
        <div className="container">
          <SectionHead kicker={t('ach.kicker')} title={t('ach.title')} />
          <div className="achievements">
            {[1, 2, 3, 4, 5].map((n, i) => (
              <Reveal key={n} delay={i * 90} className="ach-item">
                <IconCheck size={19} />
                <span>{t(`ach${n}`)}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead kicker={t('tools.kicker')} title={t('tools.title')} lead={t('tools.lead')} />
          <div className="tools-grid">
            {tools.map((tool, i) => (
              <Reveal key={tool.k} delay={i * 100} className={`${tool.cls} tool-card card card-glow`}>
                <div className="tool-icon">{tool.icon}</div>
                <div>
                  <h3 className="h3">{t(`${tool.k}.t`)}</h3>
                  <p className="muted">{t(`${tool.k}.d`)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead kicker={t('pr.kicker')} title={t('pr.title')} />
          <div className="principles">
            {principles.map((pr, i) => (
              <Reveal key={pr.k} delay={i * 110} className={`${pr.cls} pr-card card`}>
                <div className="pr-icon">{pr.icon}</div>
                <h3 className="h3">{t(`${pr.k}.t`)}</h3>
                <p className="muted">{t(`${pr.k}.d`)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}