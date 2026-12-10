import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, X, CheckCircle2, Plus } from 'lucide-react';
import { useContent } from '../../context/ContentContext.jsx';

// 사이트 전체가 쓰는 하나의 가속 곡선 (index.css --ease-out-expo 와 같은 값)
export const EASE = [0.16, 1, 0.3, 1];

// Shared animation variants
export const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};
export const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

/** Highlight the `accent` substring inside `text` in solid brand blue. */
export const Accented = ({ text = '', accent, onDark = false }) => {
  if (!accent || !text.includes(accent)) return <>{text}</>;
  const [before, after] = text.split(accent);
  return (
    <>
      {before}
      <span className={onDark ? 'text-accent-soft' : 'text-accent-primary'}>{accent}</span>
      {after}
    </>
  );
};

/**
 * Sub-page header: white page, outlined pill label, large left-aligned title.
 * A faint blue/violet wash at the top keeps it from reading as an empty band.
 */
export const PageHero = ({ eyebrow, title, accent, subhead }) => (
  <section className="relative overflow-hidden bg-bg-primary pb-[clamp(48px,6vw,88px)] pt-[calc(76px+clamp(56px,8vw,112px))]">
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 h-[560px]"
      style={{
        background:
          'radial-gradient(46% 62% at 10% 0%, rgba(37,99,235,0.10), transparent 70%), radial-gradient(38% 52% at 94% 6%, rgba(110,77,246,0.08), transparent 72%)',
      }}
    />
    <div className="wrap relative">
      {eyebrow && (
        <motion.span initial="hidden" animate="visible" variants={fadeInUp} className="eyebrow mb-7">
          {eyebrow}
        </motion.span>
      )}
      <motion.h1
        initial="hidden" animate="visible" variants={fadeInUp}
        className="h-display max-w-4xl whitespace-pre-line text-text-primary"
      >
        <Accented text={title} accent={accent} />
      </motion.h1>
      {subhead && (
        <motion.p
          initial="hidden" animate="visible" variants={fadeInUp} transition={{ delay: 0.12 }}
          className="lead mt-6 max-w-2xl whitespace-pre-line text-text-secondary"
        >
          {subhead}
        </motion.p>
      )}
    </div>
  </section>
);

/** Section heading block. */
export const SectionHeader = ({
  eyebrow, headline, accent, subhead, center, onDark = false, as: Tag = 'h2', spacing = 'mb-12 md:mb-16',
}) => {
  const MotionTag = motion[Tag] ?? motion.h2;
  return (
    <div className={`${spacing} ${center ? 'text-center' : ''}`}>
      {eyebrow && (
        <motion.span
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          className={`mb-6 ${onDark ? 'eyebrow-dark' : 'eyebrow'}`}
        >
          {eyebrow}
        </motion.span>
      )}
      <MotionTag
        initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
        className={`h-section whitespace-pre-line ${onDark ? 'text-white' : 'text-text-primary'}`}
      >
        <Accented text={headline} accent={accent} onDark={onDark} />
      </MotionTag>
      {subhead && (
        <motion.p
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          className={`lead mt-5 max-w-2xl whitespace-pre-line ${center ? 'mx-auto' : ''} ${
            onDark ? 'text-white/70' : 'text-text-secondary'
          }`}
        >
          {subhead}
        </motion.p>
      )}
    </div>
  );
};

/** True once the element has come within `margin` of the viewport. */
function useNearViewport(margin = '400px') {
  const ref = useRef(null);
  const [near, setNear] = useState(() => typeof IntersectionObserver === 'undefined');
  useEffect(() => {
    const el = ref.current;
    if (!el || near) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: margin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [margin, near]);
  return [ref, near];
}

/**
 * Looping background video under a navy shade. The 4MB clip only starts
 * downloading once the CTA is about to scroll into view, and never plays for
 * visitors who asked for reduced motion.
 */
export const CtaVideoBg = ({ src = '/footer%20background%20video.mp4' }) => {
  const [ref, near] = useNearViewport();
  const [still] = useState(() => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);
  return (
    <div ref={ref} className="absolute inset-0 bg-navy" aria-hidden>
      {near && !still && (
        <video className="h-full w-full object-cover" autoPlay loop muted playsInline preload="none">
          <source src={src} type="video/mp4" />
        </video>
      )}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(4,12,34,0.94), rgba(10,28,66,0.78) 52%, rgba(8,20,46,0.84))',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(50% 70% at 100% 0%, rgba(110,77,246,0.30), transparent 70%), radial-gradient(45% 60% at 0% 100%, rgba(37,99,235,0.32), transparent 70%)',
        }}
      />
    </div>
  );
};

/**
 * Final CTA above the footer: a rounded navy panel with the looping video.
 * Reads home.finalCta so every page shows the same closing block.
 */
export const FinalCta = () => {
  const { finalCta } = useContent('home');
  return (
    <section className="bg-bg-primary pb-[clamp(64px,8vw,120px)] pt-[clamp(64px,8vw,120px)]">
      <div className="wrap">
        <div className="relative isolate overflow-hidden rounded-[var(--radius-panel)] px-7 py-16 sm:px-12 md:px-20 md:py-24">
          <CtaVideoBg />
          <div className="relative z-10 max-w-3xl">
            <motion.span
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="block text-[clamp(24px,2.8vw,40px)] font-light leading-tight tracking-[-0.04em] text-white/60"
            >
              {finalCta.eyebrow}
            </motion.span>
            <motion.h2
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="h-display mt-1 text-white"
            >
              {finalCta.headline}
            </motion.h2>
            <motion.ul
              variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="mt-10 space-y-3.5"
            >
              {finalCta.bullets.map((b, i) => (
                <motion.li key={i} variants={fadeInUp} className="flex items-start gap-3 text-[16px] leading-relaxed text-white/80">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-accent-soft" />
                  <span>{b}</span>
                </motion.li>
              ))}
            </motion.ul>
            <motion.p
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="mt-10 text-xl font-bold leading-snug tracking-[-0.03em] text-white md:text-2xl"
            >
              {finalCta.closing}
            </motion.p>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
              <Link to="/contact" className="btn btn-white mt-9">
                {finalCta.button} <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * Horizontal numbered process timeline. A thin rail fills left→right once
 * when the row scrolls in; each step hangs off a white node. Scrolls sideways
 * on narrow screens. Shared by the Home and Service process sections.
 */
export const ProcessTimeline = ({ steps }) => (
  <div className="-mx-5 overflow-x-auto px-5 pb-4 [-ms-overflow-style:none] [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
    <motion.div
      initial="hidden" whileInView="visible" viewport={{ once: true, amount: 'some', margin: '0px 0px -15% 0px' }}
      className="relative w-max lg:w-full"
    >
      {/* rail — fills once as the row scrolls in */}
      <div className="absolute left-9 right-9 top-9 h-[2px] rounded-full bg-border-primary" aria-hidden />
      <motion.div
        aria-hidden
        className="absolute left-9 right-9 top-9 h-[2px] origin-left rounded-full"
        style={{ background: 'linear-gradient(90deg, #7fa8ff, var(--accent-primary) 55%, var(--accent-secondary))' }}
        variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 1.6, ease: EASE, delay: 0.2 } } }}
      />
      <motion.ol variants={stagger} className="relative m-0 flex list-none gap-6 p-0 lg:gap-4">
      {steps.map((item, i) => (
        <motion.li
          key={item.step ?? i}
          variants={fadeInUp}
          className="group relative z-10 flex w-52 shrink-0 flex-col items-center text-center lg:w-auto lg:flex-1"
        >
          <span className="mb-7 flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full bg-bg-elevated text-xl font-extrabold tabular-nums tracking-[-0.02em] text-accent-primary shadow-[0_0_0_1px_rgba(2,32,71,0.08),0_10px_24px_-10px_rgba(0,27,55,0.22)] ring-8 ring-bg-primary transition-[transform,background-color,color] duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 group-hover:bg-accent-primary group-hover:text-white">
            {item.step ?? String(i + 1).padStart(2, '0')}
          </span>
          {/* Fixed title slot keeps every description on one baseline. */}
          <h3 className="flex min-h-[2.7em] items-start justify-center px-2 text-[19px] font-bold leading-snug tracking-[-0.03em] text-text-primary">
            {item.title}
          </h3>
          <p className="mt-2 px-1 text-[15px] leading-relaxed text-text-secondary">{item.desc}</p>
        </motion.li>
      ))}
      </motion.ol>
    </motion.div>
  </div>
);

/** Hexagon logo watermark — echoes the UNIVER LAB brand mark. */
export const HexMark = ({ className = '' }) => (
  <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden>
    <path d="M50 4 L91 27 V73 L50 96 L9 73 V27 Z" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
    <path d="M50 26 L72 39 V65 L50 78 L28 65 V39 Z" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" opacity="0.6" />
  </svg>
);

/**
 * Service navigation cards — one per /service/:id detail page.
 * Shared by Home, Service and Company so the four detail pages are always
 * reachable through one consistent card grid.
 * Pass `withMore` to append a "서비스 더 보기" → /service button.
 */
export const ServiceCards = ({ withMore = false, tone = 'secondary' }) => {
  const { services } = useContent('serviceDetail');
  const items = services.items;
  // 페이지마다 앞뒤 섹션이 달라, 흰/회 교차가 끊기지 않도록 배경을 넘겨받는다.
  const fill = tone === 'primary' ? 'bg-bg-primary' : 'bg-bg-secondary';
  const cardFill = tone === 'primary' ? 'bg-bg-secondary shadow-none' : '';
  return (
    <section className={`section-y ${fill}`}>
      <div className="wrap">
        <SectionHeader eyebrow="Services" headline={'서비스를\n소개합니다'} accent="소개" center />
        <motion.div
          variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
        >
          {items.map((s) => (
            <motion.div key={s.id} variants={fadeInUp}>
              <Link
                to={`/service/${s.id}`}
                className={`card card-hover group relative flex min-h-[188px] flex-col justify-between overflow-hidden p-7 sm:min-h-[260px] md:min-h-[300px] ${cardFill}`}
              >
                <HexMark className="absolute -bottom-8 -right-8 h-40 w-40 text-accent-tint transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:rotate-[30deg]" />
                <span className="relative self-start rounded-full bg-accent-tint px-3 py-1.5 text-[12px] font-bold tracking-[-0.01em] text-accent-strong">
                  {s.subtitle}
                </span>
                <div className="relative">
                  <h3 className="h-card text-text-primary">{s.title}</h3>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-bold text-accent-primary">
                    자세히 보기
                    <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
        {withMore && (
          <div className="mt-12 text-center">
            <Link to="/service" className="btn btn-secondary">
              서비스 더 보기 <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

/** Reusable YouTube lightbox. */
export const VideoLightbox = ({ videoId, onClose }) => (
  <AnimatePresence>
    {videoId && (
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[60] flex items-center justify-center bg-[#040a1c]/90 p-4 backdrop-blur-md"
      >
        <button
          onClick={onClose} aria-label="닫기"
          className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
        >
          <X size={22} />
        </button>
        <motion.div
          initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.94, opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          onClick={(e) => e.stopPropagation()}
          className="aspect-video w-full max-w-5xl overflow-hidden rounded-[20px] bg-black shadow-2xl"
        >
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            title="유니버랩 미디어 제작 사례"
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

/**
 * FAQ accordion (home.faq). Shared by Home (id="faq", the "환불 기준 보기"
 * link target) and Contact.
 */
export const FaqSection = ({ id, tone = 'secondary' }) => {
  const { faq } = useContent('home');
  const [open, setOpen] = useState(null);
  return (
    <section id={id} className={`section-y scroll-mt-20 ${tone === 'primary' ? 'bg-bg-primary' : 'bg-bg-secondary'}`}>
      <div className="wrap max-w-[calc(880px+48px)]">
        <SectionHeader eyebrow={faq.eyebrow} headline={faq.headline} center />
        <div className="card divide-y divide-border-primary overflow-hidden px-6 md:px-8">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="text-[16px] font-bold leading-snug tracking-[-0.02em] text-text-primary transition-colors group-hover:text-accent-primary md:text-[17px]">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-[transform,background-color,color] duration-300 ease-[var(--ease-out-expo)] ${
                      isOpen ? 'rotate-45 bg-accent-primary text-white' : 'bg-bg-soft text-text-muted'
                    }`}
                  >
                    <Plus size={17} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="whitespace-pre-line pb-6 pr-10 text-[15.5px] leading-relaxed text-text-secondary">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
