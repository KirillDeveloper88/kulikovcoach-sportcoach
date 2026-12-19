import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useI18n, usePageTitle } from '../core/i18n';
import { ARTICLES } from '../data/articles';
import type { Category } from '../data/articles';
import { Reveal, SectionHead } from '../components/fx';
import { ArticleCard } from '../components/cards';
import { IconSearch } from '../components/Icons';

type Sort = 'new' | 'old' | 'read';
const CATS: Category[] = ['method', 'skating', 'triathlon', 'strength'];

export default function BlogPage() {
  const { t, L } = useI18n();
  usePageTitle('Sport Science');

  const [params, setParams] = useSearchParams();
  const paramCat = params.get('cat');
  const cat: 'all' | Category = CATS.includes(paramCat as Category) ? (paramCat as Category) : 'all';

  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<Sort>('new');

  const setCat = (c: 'all' | Category) => setParams(c === 'all' ? {} : { cat: c });

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    let arr = ARTICLES.filter((a) => (cat === 'all' || a.category === cat));
    if (q) {
      arr = arr.filter((a) => {
        const hay = `${L(a.title)} ${L(a.excerpt)} ${L(a.tags).join(' ')}`.toLowerCase();
        return hay.includes(q);
      });
    }
    arr = [...arr].sort((a, b) => {
      if (sort === 'new') return b.date.localeCompare(a.date);
      if (sort === 'old') return a.date.localeCompare(b.date);
      return a.readMin - b.readMin;
    });
    return arr;
  }, [cat, query, sort, L]);

  const featured = list[0];
  const rest = list.slice(1);

  return (
    <section className="section section-first">
      <div className="container">
        <SectionHead kicker={t('blog.kicker')} title={t('blog.title')} lead={t('blog.lead')} />

        <div className="blog-tools">
          <div className="search-box">
            <IconSearch size={17} />
            <input className="input" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('blog.search')} aria-label={t('blog.search')} />
          </div>
          <div className="chip-row">
            <button className={`chip ${cat === 'all' ? 'active' : ''}`} onClick={() => setCat('all')}>{t('blog.all')}</button>
            {CATS.map((c) => (
              <button key={c} className={`chip cat-${c} ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>
                {t(`cat.${c}`)}
              </button>
            ))}
          </div>
          <div className="select-wrap sort-select">
            <select className="select" value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label={t('blog.sort.new')}>
              <option value="new">{t('blog.sort.new')}</option>
              <option value="old">{t('blog.sort.old')}</option>
              <option value="read">{t('blog.sort.read')}</option>
            </select>
          </div>
        </div>

        <p className="blog-count mono">{t('blog.results')}: {list.length}</p>

        {list.length === 0 ? (
          <div className="empty">
            <p className="h3">{t('blog.empty.title')}</p>
            <p>{t('blog.empty.text')}</p>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => { setQuery(''); setCat('all'); setSort('new'); }}
            >
              {t('blog.reset')}
            </button>
          </div>
        ) : (
          <>
            {featured && (
              <Reveal className="featured-wrap">
                <ArticleCard article={featured} featured />
              </Reveal>
            )}
            <div className="articles-grid">
              {rest.map((a, i) => (
                <Reveal key={a.slug} delay={(i % 3) * 100}>
                  <ArticleCard article={a} />
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}