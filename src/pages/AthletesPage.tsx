import { useState } from 'react';
import { useI18n, usePageTitle } from '../core/i18n';
import { ATHLETES } from '../data/athletes';
import type { Discipline } from '../data/athletes';
import { Reveal, SectionHead } from '../components/fx';
import { AthleteCard, AthleteModal } from '../components/cards';

type Filter = 'all' | Discipline;

export default function AthletesPage() {
  const { t } = useI18n();
  usePageTitle(t('nav.athletes'));

  const [filter, setFilter] = useState<Filter>('all');
  const [openId, setOpenId] = useState<string | null>(null);

  const list = filter === 'all' ? ATHLETES : ATHLETES.filter((a) => a.discipline === filter);
  const openIndex = list.findIndex((a) => a.id === openId);
  const onNav = (dir: 1 | -1) => {
    if (openIndex < 0 || list.length === 0) return;
    setOpenId(list[(openIndex + dir + list.length) % list.length].id);
  };

  const chips: Array<{ id: Filter; label: string; cls: string }> = [
    { id: 'all', label: t('athletes.filter.all'), cls: '' },
    { id: 'skating', label: t('cat.skating'), cls: 'cat-skating' },
    { id: 'triathlon', label: t('cat.triathlon'), cls: 'cat-triathlon' },
    { id: 'strength', label: t('cat.strength'), cls: 'cat-strength' },
  ];

  return (
    <>
      <section className="section section-first">
        <div className="container">
          <SectionHead kicker={t('athletes.kicker')} title={t('athletes.title')} lead={t('athletes.lead')} />

          <div className="chip-row athletes-filters">
            {chips.map((c) => (
              <button key={c.id} className={`chip ${c.cls} ${filter === c.id ? 'active' : ''}`} onClick={() => setFilter(c.id)}>
                {c.label}
              </button>
            ))}
          </div>

          {list.length === 0 ? (
            <div className="empty">
              <p className="h3">{t('blog.empty.title')}</p>
              <p>{t('blog.empty.text')}</p>
              <button className="btn btn-ghost btn-sm" onClick={() => setFilter('all')}>{t('blog.reset')}</button>
            </div>
          ) : (
            <div className="athletes-grid">
              {list.map((a, i) => (
                <Reveal key={a.id} delay={(i % 3) * 110}>
                  <AthleteCard athlete={a} onOpen={() => setOpenId(a.id)} />
                </Reveal>
              ))}
            </div>
          )}

          <p className="athletes-note mono">{t('athletes.note')}</p>
        </div>
      </section>

      {openIndex >= 0 && (
        <AthleteModal athlete={list[openIndex]} onClose={() => setOpenId(null)} onNav={onNav} />
      )}
    </>
  );
}