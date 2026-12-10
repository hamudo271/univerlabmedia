import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play } from 'lucide-react';
import SEO from '../components/SEO';
import { PageHero, VideoLightbox, EASE } from '../components/common/ui.jsx';
import { useContent } from '../context/ContentContext.jsx';

const ALL = '전체';
const thumb = (id, q = 'hqdefault') => `https://img.youtube.com/vi/${id}/${q}.jpg`;

/** Hero aside — a wall of cases in a player frame, the library summarised under it. */
const ShowcaseViz = ({ projects, total, categories, onPlay }) => (
  <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
    <div
      aria-hidden
      className="absolute -inset-8 -z-10 rounded-[56px] opacity-90 blur-3xl"
      style={{ background: 'radial-gradient(55% 55% at 55% 50%, rgba(59,124,245,0.24), rgba(110,77,246,0.12) 60%, transparent 80%)' }}
    />
    <div className="navy-panel rounded-[28px] p-4 sm:p-5">
      <div className="mb-4 flex items-center gap-1.5 px-1">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="ml-3 flex items-center gap-1.5 rounded-md bg-white/[0.07] px-2.5 py-1 text-[10.5px] font-bold tracking-[0.06em] text-accent-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-[#f04452]" /> PORTFOLIO
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
        {projects.map((p, i) => (
          <button
            key={p.videoId}
            type="button"
            onClick={() => onPlay(p.videoId)}
            aria-label={`${p.category} 제작 사례 영상 보기`}
            className={`group relative block aspect-video overflow-hidden rounded-xl bg-black ring-1 ring-white/10 ${i === 1 ? 'ring-2 ring-accent-soft' : ''}`}
          >
            <img src={thumb(p.videoId)} alt="" className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.06]" />
            <span className="absolute inset-0 bg-[#050b1f]/25 transition-colors duration-300 group-hover:bg-transparent" />
            {i === 1 && (
              <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.6)]">
                <Play size={15} className="ml-0.5 fill-accent-primary text-accent-primary" />
              </span>
            )}
          </button>
        ))}
      </div>
      <div aria-hidden className="mt-4 flex flex-wrap items-center gap-1.5 px-1">
        {categories.map((c) => (
          <span key={c.name} className="rounded-full bg-white/[0.07] px-3 py-1 text-[11.5px] font-bold text-white/75 ring-1 ring-white/10">
            {c.name} <span className="text-accent-soft tabular-nums">{c.count}</span>
          </span>
        ))}
      </div>
    </div>
    <motion.div
      aria-hidden
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE, delay: 0.8 }}
      className="absolute -right-2 -top-6 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-18px_rgba(10,21,48,0.45)] sm:-right-6"
    >
      <span className="block text-[24px] font-extrabold leading-none tracking-[-0.04em] text-accent-primary tabular-nums">{total}</span>
      <span className="mt-1 block text-[11.5px] font-semibold text-text-muted">제작 사례</span>
    </motion.div>
  </div>
);

const Portfolio = () => {
  const { seo, hero, filters, projects } = useContent('portfolio');
  const [filter, setFilter] = useState(ALL);
  const [video, setVideo] = useState(null);

  const items = projects.items;
  const filtered = filter === ALL ? items : items.filter((p) => p.category === filter);

  const counts = useMemo(() => {
    const m = { [ALL]: items.length };
    items.forEach((p) => { m[p.category] = (m[p.category] || 0) + 1; });
    return m;
  }, [items]);
  const categories = filters.items
    .filter((f) => f.name !== ALL && counts[f.name])
    .map((f) => ({ name: f.name, count: counts[f.name] }));

  return (
    <div className="bg-bg-primary">
      <SEO title={seo.title} description={seo.description} path="/portfolio" />

      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.headline}
        accent="불여일견"
        subhead={hero.subhead}
        aside={<ShowcaseViz projects={items.slice(1, 7)} total={items.length} categories={categories} onPlay={setVideo} />}
      />

      <section className="bg-bg-secondary pb-[clamp(80px,10vw,140px)] pt-[clamp(48px,6vw,80px)]">
        <div className="wrap">
          {/* Filters — sticky under the header so switching never needs a scroll back up */}
          <div className="sticky top-[72px] z-20 -mx-5 mb-8 bg-bg-secondary/85 px-5 py-3 backdrop-blur-md md:top-[84px] md:mx-0 md:rounded-2xl md:px-0">
            <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="분야별 보기">
              {filters.items.map((item) => {
                const on = filter === item.name;
                return (
                  <button
                    key={item.name}
                    onClick={() => setFilter(item.name)}
                    aria-pressed={on}
                    className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-[14.5px] font-bold tracking-[-0.02em] transition-colors duration-200 ${
                      on
                        ? 'bg-accent-primary text-white shadow-[0_10px_20px_-10px_rgba(37,99,235,0.8)]'
                        : 'bg-white text-text-secondary ring-1 ring-[rgba(2,32,71,0.08)] hover:text-text-primary'
                    }`}
                  >
                    {item.name}
                    {counts[item.name] != null && (
                      <span className={`text-[12px] tabular-nums ${on ? 'text-white/75' : 'text-text-muted'}`}>{counts[item.name]}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid — the first case of each view leads at double size */}
          <motion.div layout className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-3 lg:gap-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => {
                const lead = i === 0;
                const lone = !lead && i === filtered.length - 1 && (filtered.length - 1) % 2 === 1;
                return (
                  <motion.button
                    layout
                    key={project.videoId}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    onClick={() => setVideo(project.videoId)}
                    aria-label={`${project.category} 제작 사례 영상 보기`}
                    className={`group relative overflow-hidden bg-navy text-left transition-shadow duration-500 hover:shadow-[var(--shadow-lift)] ${
                      lead
                        ? 'col-span-2 aspect-video rounded-[24px] shadow-[var(--shadow-lift)] lg:row-span-2 lg:aspect-auto'
                        : `aspect-video rounded-[18px] shadow-[var(--shadow-card)] ${lone ? 'max-lg:col-span-2' : ''}`
                    }`}
                  >
                    <img
                      src={thumb(project.videoId, lead ? 'maxresdefault' : 'hqdefault')}
                      onError={(e) => { e.currentTarget.src = thumb(project.videoId); }}
                      alt=""
                      loading={lead ? 'eager' : 'lazy'}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-[#050b1f]/75 via-[#050b1f]/5 to-transparent" />
                    <span className={`absolute rounded-full bg-white/95 font-bold text-text-primary ${lead ? 'left-5 top-5 px-3 py-1.5 text-[12px]' : 'left-2.5 top-2.5 px-2 py-0.5 text-[11px]'}`}>
                      {project.category}
                    </span>
                    {lead ? (
                      <span className="absolute bottom-5 left-5 flex items-center gap-3 md:bottom-7 md:left-7">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-[0_12px_28px_-8px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-110">
                          <Play size={20} className="ml-0.5 fill-accent-primary text-accent-primary" />
                        </span>
                        <span className="text-[15px] font-bold text-white">영상 보기</span>
                      </span>
                    ) : (
                      <span className="absolute bottom-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition-colors duration-300 group-hover:bg-accent-primary">
                        <Play size={14} className="ml-0.5 fill-white text-white" />
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <VideoLightbox videoId={video} onClose={() => setVideo(null)} />
    </div>
  );
};

export default Portfolio;
