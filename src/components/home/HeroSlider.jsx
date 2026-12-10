import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Play, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../../context/ContentContext.jsx';

const AUTOPLAY_MS = 6500;
const EASE = [0.16, 1, 0.3, 1];

const thumb = (id, q = 'maxresdefault') => `https://img.youtube.com/vi/${id}/${q}.jpg`;

/** Highlight the `accent` substring inside each title line. */
const renderTitle = (title, accent) =>
  title.split('\n').map((line, li) => {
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

/**
 * Home hero — a navy stage: the case copy on the left, the case video shown
 * as a framed player on the right, and every case as a thumbnail tab below.
 * The YouTube thumbnail stays inside the player frame so its baked-in captions
 * read as "the video" instead of fighting the headline.
 */
const HeroSlider = ({ onPlay }) => {
  const { heroSlides } = useContent('home');
  const slides = heroSlides?.items || [];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef(null);
  const total = slides.length;

  const go = useCallback((dir) => setIndex((i) => (i + dir + total) % total), [total]);

  useEffect(() => {
    if (paused || total <= 1) return undefined;
    timer.current = setTimeout(() => setIndex((i) => (i + 1) % total), AUTOPLAY_MS);
    return () => clearTimeout(timer.current);
  }, [index, paused, total]);

  if (total === 0) return null;
  const slide = slides[index];
  const [lead] = slide.desc.split('\n');

  return (
    <section
      className="relative isolate overflow-hidden bg-[#070d22] pb-[clamp(64px,7vw,104px)] pt-[calc(64px+clamp(48px,6vw,88px))] lg:pt-[calc(76px+clamp(48px,6vw,88px))]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* stage light: aurora + dot grid fading toward the bottom */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(48% 60% at 78% 34%, rgba(59,124,245,0.34), transparent 70%), radial-gradient(40% 50% at 98% 0%, rgba(110,77,246,0.30), transparent 72%), radial-gradient(50% 60% at 0% 100%, rgba(37,99,235,0.22), transparent 70%), linear-gradient(180deg, #070d22, #0a1230 60%, #080e26)',
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.55]"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          maskImage: 'radial-gradient(70% 70% at 70% 40%, #000 20%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(70% 70% at 70% 40%, #000 20%, transparent 75%)',
        }}
      />

      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.12fr] lg:gap-16">
        {/* Copy */}
        <div className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <span className="eyebrow-dark mb-7">{slide.eyebrow}</span>
              <h1 className="text-[clamp(32px,4.1vw,56px)] font-extrabold leading-[1.16] tracking-[-0.045em] text-white">
                {renderTitle(slide.title, slide.accent)}
              </h1>
              <p className="lead mt-6 max-w-lg whitespace-pre-line text-white/70">{slide.desc}</p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link to="/contact" className="btn btn-primary">
              {heroSlides.ctaPrimary} <ArrowRight size={18} />
            </Link>
            <Link to="/portfolio" className="btn btn-glass">
              <Play size={16} className="fill-white" /> {heroSlides.ctaSecondary}
            </Link>
          </div>

          {/* slide position — one segment per case, the active one fills */}
          <div className="mt-12 flex items-center gap-5">
            <span className="text-sm font-bold tabular-nums text-white">
              {String(index + 1).padStart(2, '0')}
              <span className="text-white/35"> / {String(total).padStart(2, '0')}</span>
            </span>
            <div className="flex flex-1 gap-1.5 sm:max-w-[240px]" aria-hidden>
              {slides.map((_, i) => (
                <span key={i} className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/15">
                  {i < index && <span className="absolute inset-0 bg-white/45" />}
                  {i === index && (
                    <motion.span
                      key={index + (paused ? '-p' : '')}
                      className="absolute inset-y-0 left-0 bg-accent-soft"
                      initial={{ width: paused ? '100%' : '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: paused ? 0 : AUTOPLAY_MS / 1000, ease: 'linear' }}
                    />
                  )}
                </span>
              ))}
            </div>
            <div className="ml-auto flex gap-2 lg:ml-0">
              <button
                onClick={() => go(-1)}
                aria-label="이전 사례"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white/40 hover:text-white"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => go(1)}
                aria-label="다음 사례"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-white/40 hover:text-white"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Player */}
        <div className="relative min-w-0">
          <div
            aria-hidden
            className="absolute -inset-10 -z-10 rounded-[64px] opacity-80 blur-3xl"
            style={{ background: 'radial-gradient(55% 55% at 55% 50%, rgba(59,124,245,0.45), rgba(110,77,246,0.18) 60%, transparent 80%)' }}
          />
          <div className="overflow-hidden rounded-[22px] bg-[#0d1532] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.09)]">
            {/* window chrome */}
            <div className="flex items-center gap-1.5 border-b border-white/[0.07] px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="mx-auto flex h-6 items-center gap-2 rounded-md bg-white/[0.06] px-3 text-[11px] font-semibold text-white/55">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f04452]" />
                {slide.eyebrow}
              </span>
              <span className="w-[42px]" />
            </div>

            <button
              type="button"
              onClick={() => onPlay?.(slide.videoId)}
              aria-label={`${slide.eyebrow} 사례 영상 재생`}
              className="group relative block aspect-video w-full overflow-hidden bg-black text-left"
            >
              <AnimatePresence mode="sync" initial={false}>
                <motion.img
                  key={slide.videoId}
                  src={thumb(slide.videoId)}
                  onError={(e) => {
                    e.currentTarget.src = thumb(slide.videoId, 'hqdefault');
                  }}
                  alt=""
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: EASE }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
              <span className="absolute inset-0 bg-gradient-to-t from-[#050b1f]/80 via-[#050b1f]/10 to-transparent" />
              <span className="absolute left-1/2 top-1/2 flex h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-110">
                <Play size={24} className="ml-1 fill-accent-primary text-accent-primary" />
              </span>
              {/* player bar */}
              <span className="absolute inset-x-4 bottom-3.5 flex items-center gap-3">
                <span className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-white/25">
                  <motion.span
                    key={index + (paused ? '-p' : '')}
                    className="absolute inset-y-0 left-0 bg-[#f04452]"
                    initial={{ width: paused ? '100%' : '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: paused ? 0 : AUTOPLAY_MS / 1000, ease: 'linear' }}
                  />
                </span>
                <span className="text-[11px] font-semibold text-white/75">영상 보기</span>
              </span>
            </button>
          </div>

          {/* result chip — the first line of the case copy */}
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.15 }}
              className="absolute -bottom-6 left-4 hidden max-w-[320px] items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.45)] sm:flex lg:-left-8"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-accent-primary">
                <TrendingUp size={18} />
              </span>
              <span className="text-[13.5px] font-bold leading-snug tracking-[-0.02em] text-text-primary">{lead}</span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* every case as a tab */}
      <div className="wrap mt-16 lg:mt-20">
        <div
          role="tablist"
          aria-label="제작 사례"
          className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:grid md:px-0 [&::-webkit-scrollbar]:hidden"
          style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))` }}
        >
          {slides.map((s, i) => {
            const on = i === index;
            return (
              <button
                key={s.videoId}
                role="tab"
                aria-selected={on}
                onClick={() => setIndex(i)}
                className={`group flex w-[220px] shrink-0 items-center gap-3 rounded-2xl p-2 pr-3 text-left transition-colors duration-300 md:w-auto ${
                  on ? 'bg-white/[0.09] ring-1 ring-white/20' : 'hover:bg-white/[0.05]'
                }`}
              >
                <span className="relative aspect-video w-[72px] shrink-0 overflow-hidden rounded-lg bg-white/10">
                  <img src={thumb(s.videoId, 'mqdefault')} alt="" loading="lazy" className={`h-full w-full object-cover transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-55 group-hover:opacity-80'}`} />
                </span>
                <span className="min-w-0">
                  <span className={`block text-[11px] font-bold tracking-[0.04em] ${on ? 'text-accent-soft' : 'text-white/45'}`}>{s.eyebrow}</span>
                  <span className={`mt-0.5 block truncate text-[13px] font-semibold ${on ? 'text-white' : 'text-white/60'}`}>
                    {s.desc.split('\n')[0]}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
