import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play } from 'lucide-react';
import SEO from '../components/SEO';
import { PageHero, VideoLightbox } from '../components/common/ui.jsx';
import { useContent } from '../context/ContentContext.jsx';

const ALL = '전체';

const Portfolio = () => {
  const { seo, hero, filters, projects } = useContent('portfolio');
  const [filter, setFilter] = useState(ALL);
  const [video, setVideo] = useState(null);

  const items = projects.items;
  const filtered = filter === ALL ? items : items.filter((p) => p.category === filter);

  return (
    <div className="bg-bg-primary">
      <SEO title={seo.title} description={seo.description} path="/portfolio" />

      <PageHero eyebrow={hero.eyebrow} title={hero.headline} accent="불여일견" subhead={hero.subhead} />

      <section className="bg-bg-primary pb-[clamp(80px,10vw,140px)]">
        <div className="wrap">
          {/* Filters */}
          <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="분야별 보기">
            {filters.items.map((item) => {
              const on = filter === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => setFilter(item.name)}
                  aria-pressed={on}
                  className={`h-10 rounded-[12px] px-4 text-[14.5px] font-semibold tracking-[-0.02em] transition-colors duration-200 ${
                    on ? 'bg-text-primary text-white' : 'bg-bg-soft text-text-secondary hover:bg-[#e5e8eb] hover:text-text-primary'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.button
                  layout
                  key={project.videoId}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setVideo(project.videoId)}
                  aria-label={`${project.category} 제작 사례 영상 보기`}
                  className="group relative aspect-video overflow-hidden rounded-[20px] bg-navy text-left shadow-[var(--shadow-card)] transition-shadow duration-500 hover:shadow-[var(--shadow-lift)]"
                >
                  <img
                    src={`https://img.youtube.com/vi/${project.videoId}/hqdefault.jpg`}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050b1f]/70 via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11.5px] font-bold text-text-primary">
                    {project.category}
                  </span>
                  <span className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/18 backdrop-blur-md transition-colors duration-300 group-hover:bg-accent-primary">
                    <Play size={17} className="ml-0.5 fill-white text-white" />
                  </span>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <VideoLightbox videoId={video} onClose={() => setVideo(null)} />
    </div>
  );
};

export default Portfolio;
