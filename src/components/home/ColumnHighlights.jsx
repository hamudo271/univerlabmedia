import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionHeader, fadeInUp, stagger } from '../common/ui.jsx';
import { postsApi } from '../../lib/api.js';

function fmtDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

/**
 * Home-page "latest columns" section. Pulls the 3 newest published posts.
 * Renders nothing until at least one post exists, so it stays invisible
 * pre-launch and never shows an empty shell.
 */
const ColumnHighlights = () => {
  const [items, setItems] = useState(null);

  useEffect(() => {
    let alive = true;
    postsApi
      .latest(3)
      .then((res) => alive && setItems(res.items))
      .catch(() => alive && setItems([]));
    return () => {
      alive = false;
    };
  }, []);

  if (!items || items.length === 0) return null;

  return (
    /* 앞의 ServiceCards 가 회색 바닥이라, 여기는 흰색으로 두어 교차 리듬을 유지한다. */
    <section className="section-y bg-bg-primary">
      <div className="wrap">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <SectionHeader eyebrow="Insights" headline={'최신\n인사이트'} accent="인사이트" spacing="" />
          <Link to="/column" className="btn btn-secondary btn-sm hidden md:inline-flex">
            칼럼 더 보기 <ArrowRight size={16} />
          </Link>
        </div>
        <motion.div
          variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {items.map((post) => (
            <motion.article key={post.id} variants={fadeInUp} className="group">
              <Link to={`/column/${encodeURIComponent(post.slug)}`} className="flex h-full flex-col">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-bg-soft">
                  {post.thumbnailUrl ? (
                    <img
                      src={post.thumbnailUrl} alt={post.title} loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div
                      className="absolute inset-0"
                      style={{ background: 'radial-gradient(70% 80% at 20% 10%, rgba(37,99,235,0.18), transparent 70%), radial-gradient(60% 70% at 90% 100%, rgba(110,77,246,0.14), transparent 70%)' }}
                    />
                  )}
                  {post.category && (
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[12px] font-bold text-text-primary shadow-[0_2px_8px_rgba(0,27,55,0.10)]">
                      {post.category}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col px-1 pt-5">
                  <h3 className="h-card text-[19px] text-text-primary transition-colors group-hover:text-accent-primary md:text-[20px]">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-2 text-[15px] leading-relaxed text-text-secondary">{post.excerpt}</p>
                  <time dateTime={post.publishedAt} className="mt-4 text-[13px] font-medium tabular-nums text-text-muted">
                    {fmtDate(post.publishedAt)}
                  </time>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>
        <div className="mt-12 text-center md:hidden">
          <Link to="/column" className="btn btn-secondary">
            칼럼 더 보기 <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ColumnHighlights;
