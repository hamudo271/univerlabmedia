import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../../context/ContentContext.jsx';

const AUTOPLAY_MS = 6000;

/** Highlight the `accent` substring inside a title line with gradient text. */
const renderTitle = (title, accent) => {
  const lines = title.split('\n');
  return lines.map((line, li) => {
    if (!accent || !line.includes(accent)) {
      return (
        <span key={li} className="block">
          {line}
        </span>
      );
    }
    const [before, after] = line.split(accent);
    return (
      <span key={li} className="block">
        {before}
        <span className="text-accent-soft">{accent}</span>
        {after}
      </span>
    );
  });
};

const HeroSlider = () => {
  const { heroSlides } = useContent('home');
  const slides = heroSlides?.items || [];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef(null);
  const total = slides.length;

  const go = useCallback(
    (dir) => setIndex((i) => (i + dir + total) % total),
    [total]
  );
  const goTo = useCallback((i) => setIndex(i), []);

  useEffect(() => {
    if (paused || total <= 1) return undefined;
    timer.current = setTimeout(() => setIndex((i) => (i + 1) % total), AUTOPLAY_MS);
    return () => clearTimeout(timer.current);
  }, [index, paused, total]);

  if (total === 0) return null;
  const slide = slides[index];

  return (
    <section
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-navy pt-16 lg:pt-[76px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background slides (crossfade) */}
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            src={`https://img.youtube.com/vi/${slide.videoId}/maxresdefault.jpg`}
            alt=""
            aria-hidden
            className="h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.src = `https://img.youtube.com/vi/${slide.videoId}/hqdefault.jpg`;
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Navy shade — heavy on the left where the copy sits, so text baked
          into the thumbnails never competes with the headline. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(4,12,34,0.94) 0%, rgba(6,18,46,0.86) 38%, rgba(12,38,86,0.55) 68%, rgba(8,20,46,0.62) 100%)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050b1f] via-transparent to-[#050b1f]/40" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 70% at 8% 100%, rgba(37,99,235,0.30), transparent 70%), radial-gradient(45% 55% at 92% 0%, rgba(110,77,246,0.24), transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="wrap relative z-10 flex h-full items-center">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="eyebrow-dark mb-7">{slide.eyebrow}</span>
              <h1 className="mb-6 text-[clamp(36px,5vw,68px)] font-extrabold leading-[1.13] tracking-[-0.04em] text-white">
                {renderTitle(slide.title, slide.accent)}
              </h1>
              <p className="lead mb-10 max-w-xl whitespace-pre-line text-white/75">
                {slide.desc}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link to="/contact" className="btn btn-primary">
                  {heroSlides.ctaPrimary} <ArrowRight size={18} />
                </Link>
                <Link to="/portfolio" className="btn btn-glass">
                  <Play size={16} className="fill-white" /> {heroSlides.ctaSecondary}
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Controls — bottom bar */}
      <div className="wrap absolute bottom-8 left-0 right-0 z-20 flex items-center gap-6 md:bottom-10">
        <span className="text-sm font-bold tabular-nums text-white">
          {String(index + 1).padStart(2, '0')}
          <span className="text-white/40"> / {String(total).padStart(2, '0')}</span>
        </span>
        <div className="relative hidden h-[2px] max-w-xs flex-1 overflow-hidden rounded-full bg-white/20 md:block">
          <motion.div
            key={index + (paused ? '-p' : '')}
            className="absolute inset-y-0 left-0 bg-accent-soft"
            initial={{ width: '0%' }}
            animate={{ width: paused ? '0%' : '100%' }}
            transition={{ duration: paused ? 0 : AUTOPLAY_MS / 1000, ease: 'linear' }}
          />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => go(-1)}
            aria-label="이전 슬라이드"
            className="btn-glass flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="다음 슬라이드"
            className="btn-glass flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-[50px] left-1/2 z-20 flex -translate-x-1/2 gap-2 md:hidden">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`슬라이드 ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? 'w-6 bg-accent-soft' : 'w-1.5 bg-white/30'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
