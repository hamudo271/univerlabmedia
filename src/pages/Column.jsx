import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { PageHero, FinalCta, fadeInUp, stagger } from '../components/common/ui.jsx';
import { useContent } from '../context/ContentContext.jsx';
import { postsApi } from '../lib/api.js';

function fmtDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

const Column = () => {
  const { seo, hero, list } = useContent('column');

  const [page, setPage] = useState(1);
  const [category, setCategory] = useState(null);
  const [data, setData] = useState(null); // { items, totalPages, categories, total }
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    postsApi
      .list({ page, category })
      .then((res) => {
        if (alive) setData(res);
      })
      .catch(() => {
        if (alive) setData({ items: [], totalPages: 0, categories: [], total: 0 });
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [page, category]);

  const hasPosts = data && data.items.length > 0;
  // Pre-launch fallback: when no published posts exist, keep showing the static
  // demo cards (non-clickable) so the page never looks broken.
  const showFallback = !loading && !hasPosts && page === 1 && !category;

  return (
    <div className="bg-bg-primary">
      <SEO title={seo.title} description={seo.description} path="/column" />

      <PageHero eyebrow={hero.eyebrow} title={hero.headline} accent="인사이트" subhead={hero.subhead} />

      <section className="bg-bg-primary pb-[clamp(56px,7vw,96px)]">
        <div className="wrap">
          {/* Category filter — only when real posts define categories */}
          {data && data.categories.length > 0 && (
            <div className="mb-10 flex flex-wrap gap-2 border-b border-border-primary pb-8" role="group" aria-label="카테고리">
              <FilterChip active={!category} onClick={() => { setCategory(null); setPage(1); }}>
                전체
              </FilterChip>
              {data.categories.map((c) => (
                <FilterChip
                  key={c}
                  active={category === c}
                  onClick={() => { setCategory(c); setPage(1); }}
                >
                  {c}
                </FilterChip>
              ))}
            </div>
          )}

          {loading ? (
            <div className="py-24 text-center text-text-muted" aria-live="polite">불러오는 중…</div>
          ) : hasPosts ? (
            <>
              <motion.div
                variants={stagger} initial="hidden" animate="visible"
                className="grid grid-cols-1 gap-x-5 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
              >
                {data.items.map((post) => (
                  <PostCard key={post.id} post={post} readMore={list.readMore} />
                ))}
              </motion.div>

              {data.totalPages > 1 && (
                <Pagination
                  page={page}
                  totalPages={data.totalPages}
                  onChange={(p) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                />
              )}
            </>
          ) : showFallback ? (
            /* animate (not whileInView): this grid mounts after the fetch
               resolves while already inside the viewport, and the in-view
               observer misses that case — cards stayed at opacity 0. */
            <motion.div variants={stagger} initial="hidden" animate="visible">
              {/* 공개 전 상태를 명시해, 클릭되지 않는 카드가 "고장"으로
                  읽히지 않게 한다 */}
              <motion.div variants={fadeInUp} className="mb-10 text-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-bg-soft px-5 py-2.5 text-sm font-semibold text-text-secondary">
                  <span className="inline-flex h-2 w-2 rounded-full bg-accent-primary" />
                  첫 칼럼을 준비하고 있어요 — 아래는 공개 예정 주제입니다
                </span>
              </motion.div>
              <div className="grid grid-cols-1 gap-x-5 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                {list.items.map((item, i) => (
                  <FallbackCard key={i} item={item} />
                ))}
              </div>
            </motion.div>
          ) : (
            <div className="py-24 text-center text-text-muted">
              {category ? '해당 카테고리의 글이 아직 없습니다.' : '아직 등록된 칼럼이 없습니다.'}
            </div>
          )}
        </div>
      </section>

      <FinalCta />
    </div>
  );
};

const THUMB_WASH = {
  background:
    'radial-gradient(70% 80% at 20% 10%, rgba(37,99,235,0.16), transparent 70%), radial-gradient(60% 70% at 90% 100%, rgba(110,77,246,0.12), transparent 70%)',
};

function PostCard({ post, readMore }) {
  return (
    <motion.article variants={fadeInUp} className="group">
      <Link to={`/column/${encodeURIComponent(post.slug)}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-bg-soft">
          {post.thumbnailUrl ? (
            <img
              src={post.thumbnailUrl} alt={post.title} loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
            />
          ) : (
            <div className="absolute inset-0" style={THUMB_WASH} />
          )}
        </div>
        <div className="flex flex-1 flex-col px-1 pt-5">
          {post.category && (
            <span className="mb-2.5 text-[13px] font-bold text-accent-primary">{post.category}</span>
          )}
          <h3 className="h-card text-[19px] text-text-primary transition-colors group-hover:text-accent-primary md:text-[20px]">
            {post.title}
          </h3>
          <p className="mt-2.5 line-clamp-2 text-[15px] leading-relaxed text-text-secondary">{post.excerpt}</p>
          <div className="mt-auto flex items-center justify-between pt-4 text-[13px]">
            <time dateTime={post.publishedAt} className="font-medium tabular-nums text-text-muted">
              {fmtDate(post.publishedAt)}
            </time>
            <span className="inline-flex items-center gap-1 font-semibold text-text-secondary transition-colors group-hover:text-accent-primary">
              {readMore} <ArrowUpRight size={14} />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

// Static, non-clickable teaser card for the pre-launch empty state.
// No hover lift and no READ MORE label — nothing should suggest a link.
function FallbackCard({ item }) {
  return (
    <motion.article variants={fadeInUp} className="flex flex-col">
      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[20px] bg-bg-soft">
        <div className="absolute inset-0" style={THUMB_WASH} />
        <span className="relative rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-text-primary">{item.badge}</span>
        <span className="absolute right-4 top-4 rounded-full bg-white/80 px-3 py-1 text-[11px] font-bold text-text-muted">
          공개 예정
        </span>
      </div>
      <div className="flex flex-1 flex-col px-1 pt-5">
        <h3 className="h-card text-[19px] text-text-primary md:text-[20px]">{item.title}</h3>
        <p className="mt-2.5 line-clamp-2 text-[15px] leading-relaxed text-text-secondary">{item.desc}</p>
        <div className="mt-auto pt-4 text-[13px] text-text-muted">{item.date}</div>
      </div>
    </motion.article>
  );
}

function FilterChip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`h-10 rounded-[12px] px-4 text-[14.5px] font-semibold tracking-[-0.02em] transition-colors duration-200 ${
        active ? 'bg-text-primary text-white' : 'bg-bg-soft text-text-secondary hover:bg-[#e5e8eb] hover:text-text-primary'
      }`}
    >
      {children}
    </button>
  );
}

function Pagination({ page, totalPages, onChange }) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const step =
    'h-10 rounded-[12px] px-4 text-[14px] font-semibold text-text-secondary transition-colors hover:bg-bg-soft hover:text-text-primary disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent';
  return (
    <nav className="mt-16 flex items-center justify-center gap-1.5 border-t border-border-primary pt-10" aria-label="페이지">
      <button onClick={() => onChange(page - 1)} disabled={page <= 1} className={step}>
        이전
      </button>
      {pages.map((p) => (
        <button
          key={p} onClick={() => onChange(p)}
          aria-current={p === page ? 'page' : undefined}
          className={`h-10 w-10 rounded-[12px] text-[14px] font-semibold tabular-nums transition-colors ${
            p === page ? 'bg-text-primary text-white' : 'text-text-secondary hover:bg-bg-soft hover:text-text-primary'
          }`}
        >
          {p}
        </button>
      ))}
      <button onClick={() => onChange(page + 1)} disabled={page >= totalPages} className={step}>
        다음
      </button>
    </nav>
  );
}

export default Column;
