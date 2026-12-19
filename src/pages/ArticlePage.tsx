import { useParams, Link } from 'react-router-dom';
import { useI18n, usePageTitle } from '../core/i18n';
import { useScrollProgress } from '../core/hooks';
import { useToast } from '../core/toast';
import { ARTICLES } from '../data/articles';
import { ECGDivider, Reveal } from '../components/fx';
import { ArticleCard, fmtDate } from '../components/cards';
import { IconArrowRight, IconCopy, IconTelegram } from '../components/Icons';

export default function ArticlePage() {
  const { slug } = useParams();
  const { t, L, lang } = useI18n();
  const toast = useToast();
  const progress = useScrollProgress();

  const article = ARTICLES.find((a) => a.slug === slug);
  usePageTitle(article ? L(article.title) : t('article.notFound'));

  if (!article) {
    return (
      <div className="notfound container">
        <p className="nf-code grad-text">404</p>
        <h1 className="h2">{t('article.notFound')}</h1>
        <p className="muted">{t('article.notFoundText')}</p>
        <Link to="/blog" className="btn btn-primary">{t('article.back')}</Link>
      </div>
    );
  }

  const sorted = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));
  const idx = sorted.findIndex((a) => a.slug === article.slug);
  // Более новая — выше по списку (idx - 1), более старая — ниже; переходы идут по кругу
  const newer = sorted[(idx - 1 + sorted.length) % sorted.length];
  const older = sorted[(idx + 1) % sorted.length];
  const related = ARTICLES.filter((a) => a.category === article.category && a.slug !== article.slug).slice(0, 2);
  const tags = L(article.tags);

  const copyLink = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    toast.push(t('toast.linkCopied'));
  };

  const renderBlock = (i: number) => {
    const b = article.blocks[i];
    const content = lang === 'ru' ? b.ru : b.en;
    if (b.kind === 'h2') return <h2 key={i}>{content as string}</h2>;
    if (b.kind === 'quote') return <blockquote key={i}>{content as string}</blockquote>;
    if (b.kind === 'ul') {
      return (
        <ul key={i}>
          {(content as string[]).map((li, j) => <li key={j}>{li}</li>)}
        </ul>
      );
    }
    return <p key={i}>{content as string}</p>;
  };

  return (
    <>
      <div className="ap-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />

      <header className={`ap-hero cat-${article.category}`}>
        <div className="aurora" aria-hidden="true"><div className="aurora-blob b1" /></div>
        <div className="container">
          <Reveal>
            <div className="ap-meta mono">
              <Link to="/blog" className="ap-back"><IconArrowRight size={14} style={{ transform: 'rotate(180deg)' }} /> {t('article.back')}</Link>
              <span className="tag">{t(`cat.${article.category}`)}</span>
              <span>{fmtDate(article.date, lang)}</span>
              <span>·</span>
              <span>{article.readMin} {t('blog.min')}</span>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="h1 ap-title">{L(article.title)}</h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="lead">{L(article.excerpt)}</p>
          </Reveal>
          <Reveal delay={240}>
            <div className="ap-tags">
              {tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
            </div>
          </Reveal>
        </div>
      </header>

      <div className="container">
        <ECGDivider />
        <article className={`ap-body cat-${article.category}`}>
          {article.blocks.map((_, i) => renderBlock(i))}
        </article>

        <div className="ap-share">
          <button className="btn btn-ghost btn-sm" onClick={copyLink}>
            <IconCopy size={15} /> {t('article.copy')}
          </button>
          <a
            className="btn btn-ghost btn-sm"
            target="_blank"
            rel="noreferrer"
            href={`https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(L(article.title))}`}
          >
            <IconTelegram size={15} /> {t('article.tg')}
          </a>
        </div>

        <nav className="ap-nav" aria-label={t('blog.title')}>
          <Link to={`/blog/${older.slug}`} className="ap-nav-card">
            <span className="an-dir mono">{t('article.prev')}</span>
            <span className="an-title">{L(older.title)}</span>
          </Link>
          <Link to={`/blog/${newer.slug}`} className="ap-nav-card next">
            <span className="an-dir mono">{t('article.next')}</span>
            <span className="an-title">{L(newer.title)}</span>
          </Link>
        </nav>

        {related.length > 0 && (
          <section className="ap-related">
            <h2 className="h2">{t('article.related')}</h2>
            <div className="related-grid">
              {related.map((a) => <ArticleCard key={a.slug} article={a} />)}
            </div>
          </section>
        )}
      </div>
    </>
  );
}