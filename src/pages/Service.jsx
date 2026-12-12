import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import {
  PenLine, Compass, Scissors, Users,
  ClipboardList, MessagesSquare, FileText, CalendarDays, Camera, Clapperboard, RefreshCw, Rocket,
} from 'lucide-react';
import SEO from '../components/SEO';
import { PageHero, FinalCta, ServiceCards, Accented, EASE, fadeInUp, stagger } from '../components/common/ui.jsx';
import { Well } from '../components/common/visuals.jsx';
import { PdcaViz, FailureViz } from '../components/service/overview.jsx';
import { useContent } from '../context/ContentContext.jsx';

const reveal = { initial: 'hidden', whileInView: 'visible', viewport: { once: true }, variants: fadeInUp };

/** h2 on the left, lead on the right — the split header used across the site. */
const SplitHeader = ({ eyebrow, headline, accent, subhead, onDark = false }) => (
  <div className="mb-12 grid gap-5 md:mb-16 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-12">
    <div>
      <motion.span {...reveal} className={`mb-6 ${onDark ? 'eyebrow-dark' : 'eyebrow'}`}>{eyebrow}</motion.span>
      <motion.h2 {...reveal} className={`h-section whitespace-pre-line ${onDark ? 'text-white' : 'text-text-primary'}`}>
        <Accented text={headline} accent={accent} onDark={onDark} />
      </motion.h2>
    </div>
    {subhead && (
      <motion.p {...reveal} className={`lead whitespace-pre-line ${onDark ? 'text-white/70' : 'text-text-secondary'}`}>
        {subhead}
      </motion.p>
    )}
  </div>
);

const FailureSection = () => {
  const { failure } = useContent('service');
  return (
    <section className="section-y bg-bg-primary">
      <div className="wrap">
        <SplitHeader eyebrow={failure.eyebrow} headline={failure.headline} accent="실패" subhead={failure.subhead} />
        <motion.div
          variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-4"
        >
          {failure.reasons.map((reason, i) => (
            <motion.div
              key={i} variants={fadeInUp}
              className="card card-hover group flex flex-col overflow-hidden ring-1 ring-[rgba(2,32,71,0.06)]"
            >
              <Well className="h-[150px] md:h-[164px]">
                <FailureViz index={i} />
              </Well>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <span className="self-start rounded-full bg-[#fdecee] px-2.5 py-1 text-[11.5px] font-bold tabular-nums text-[#d13b40]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="h-card mt-4 text-text-primary">{reason.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">{reason.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const PRINCIPLE_ICONS = [PenLine, Compass, Scissors, Users];

const PrinciplesSection = () => {
  const { principles } = useContent('service');
  return (
    <section className="section-y bg-bg-secondary">
      <div className="wrap">
        <div className="navy-panel rounded-[var(--radius-panel)] px-6 py-12 sm:px-10 md:px-14 md:py-16 lg:px-16 lg:py-20">
          <SplitHeader
            eyebrow={principles.eyebrow} headline={principles.headline} accent="경영철칙"
            subhead={principles.subhead} onDark
          />
          <motion.div
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4"
          >
            {principles.items.map((item, i) => {
              const Icon = PRINCIPLE_ICONS[i % PRINCIPLE_ICONS.length];
              return (
                <motion.div
                  key={i} variants={fadeInUp}
                  className="glass-tile group relative overflow-hidden rounded-[22px] p-7 md:p-8"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute right-6 top-4 text-[64px] font-extrabold leading-none tracking-[-0.06em] text-white/[0.06] tabular-nums transition-colors duration-500 group-hover:text-white/[0.12]"
                  >
                    {item.num}
                  </span>
                  <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-accent-primary text-white shadow-[0_10px_20px_-10px_rgba(37,99,235,0.9)]">
                    <Icon size={20} strokeWidth={2.1} />
                  </span>
                  <h3 className="h-card relative mt-7 text-white">{item.title}</h3>
                  <p className="relative mt-2.5 text-[15px] leading-relaxed text-white/70">{item.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const STEP_ICONS = [ClipboardList, MessagesSquare, FileText, CalendarDays, Camera, Clapperboard, RefreshCw, Rocket];
const stepNo = (item, i) => item.step ?? String(i + 1).padStart(2, '0');

/**
 * Work process — a rail that fills as the list scrolls past, with the step
 * under the reading line lit. On desktop a pinned panel mirrors that step.
 */
const ProcessSection = () => {
  const { process } = useContent('service');
  const steps = process.steps;
  const listRef = useRef(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 60%', 'end 60%'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length)));
    setActive((cur) => (cur === next ? cur : next));
  });
  const current = steps[active];
  const ActiveIcon = STEP_ICONS[active % STEP_ICONS.length];

  return (
    <section className="section-y relative bg-bg-primary">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(40% 40% at 0% 0%, rgba(37,99,235,0.07), transparent 70%), radial-gradient(36% 40% at 100% 100%, rgba(110,77,246,0.07), transparent 70%)',
        }}
      />
      <div className="wrap relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* left — header, then a panel that follows the reader */}
        <div className="lg:sticky lg:top-[120px] lg:self-start">
          <motion.span {...reveal} className="eyebrow mb-6">{process.eyebrow}</motion.span>
          <motion.h2 {...reveal} className="h-section text-text-primary">
            <Accented text={process.headline} accent="프로세스" />
          </motion.h2>

          <div aria-hidden className="navy-panel mt-10 hidden rounded-[28px] p-8 lg:block xl:p-10">
            <div className="flex items-start justify-between">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-primary text-white shadow-[0_14px_30px_-12px_rgba(59,124,245,0.9)]">
                <ActiveIcon size={24} strokeWidth={2} />
              </span>
              <span className="text-[15px] font-bold tabular-nums text-white/40">
                <span className="text-white">{stepNo(current, active)}</span> / {String(steps.length).padStart(2, '0')}
              </span>
            </div>
            <div className="relative mt-14 h-[88px] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={active}
                  initial={{ y: 28, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -28, opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="absolute inset-x-0 top-0"
                >
                  <span className="block text-[28px] font-extrabold leading-tight tracking-[-0.04em] text-white xl:text-[32px]">
                    {current.title}
                  </span>
                  <span className="mt-2 block text-[15px] leading-relaxed text-white/60">{current.desc}</span>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-8 flex gap-1.5">
              {steps.map((_, i) => (
                <span key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                  <span
                    className="block h-full rounded-full bg-gradient-to-r from-[#7fa8ff] to-accent-primary transition-transform duration-500 ease-[var(--ease-out-expo)]"
                    style={{ transform: `scaleX(${i <= active ? 1 : 0})`, transformOrigin: 'left' }}
                  />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* right — the steps on a rail */}
        <ol ref={listRef} className="relative m-0 list-none p-0">
          <span aria-hidden className="absolute bottom-7 left-[27px] top-7 w-[2px] rounded-full bg-border-primary" />
          <motion.span
            aria-hidden
            className="absolute bottom-7 left-[27px] top-7 w-[2px] origin-top rounded-full"
            style={{ scaleY: scrollYProgress, background: 'linear-gradient(180deg, #7fa8ff, var(--accent-primary) 55%, var(--accent-secondary))' }}
          />
          {steps.map((item, i) => {
            const Icon = STEP_ICONS[i % STEP_ICONS.length];
            const on = i === active;
            const done = i < active;
            return (
              <li key={stepNo(item, i)} className="relative grid grid-cols-[56px_1fr] gap-4 pb-4 last:pb-0 md:gap-6">
                <span
                  className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl transition-[background-color,color,box-shadow] duration-500 ${
                    on
                      ? 'bg-accent-primary text-white shadow-[0_14px_30px_-10px_rgba(37,99,235,0.75)]'
                      : done
                        ? 'bg-accent-tint text-accent-primary ring-1 ring-[rgba(37,99,235,0.15)]'
                        : 'bg-white text-text-muted ring-1 ring-[rgba(2,32,71,0.08)]'
                  }`}
                >
                  <Icon size={22} strokeWidth={2} />
                </span>
                <div
                  className={`rounded-[22px] px-6 py-5 transition-[background-color,box-shadow] duration-500 md:px-7 md:py-6 ${
                    on ? 'bg-white shadow-[var(--shadow-lift)] ring-1 ring-[rgba(2,32,71,0.05)]' : ''
                  }`}
                >
                  <span className={`text-[13px] font-extrabold tabular-nums tracking-[0.02em] transition-colors duration-500 ${on ? 'text-accent-primary' : 'text-text-muted'}`}>
                    {stepNo(item, i)}
                  </span>
                  <h3 className={`mt-1 text-[19px] font-bold tracking-[-0.03em] transition-colors duration-500 md:text-[21px] ${on || done ? 'text-text-primary' : 'text-text-secondary'}`}>
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-text-secondary">{item.desc}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

const Service = () => {
  const { seo, hero } = useContent('service');
  return (
    <div className="bg-bg-primary">
      <SEO title={seo.title} description={seo.description} path="/service" />
      <PageHero
        eyebrow={hero.eyebrow}
        title={`${hero.headlineLine1}\n${hero.headlineLine2}`}
        accent={hero.headlineLine2}
        subhead={hero.subhead}
        aside={<PdcaViz label={hero.eyebrow} centre={hero.headlineLine1} />}
      />
      <ServiceCards />
      <FailureSection />
      <PrinciplesSection />
      <ProcessSection />
      <FinalCta />
    </div>
  );
};

export default Service;
