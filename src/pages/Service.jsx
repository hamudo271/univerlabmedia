import React from 'react';
import { motion } from 'framer-motion';
import {
  PenLine, Compass, Scissors, Users,
  ClipboardList, MessagesSquare, FileText, CalendarDays, Camera, Clapperboard, RefreshCw, Rocket,
} from 'lucide-react';
import SEO from '../components/SEO';
import { PageHero, FinalCta, ServiceCards, Accented, fadeInUp, stagger } from '../components/common/ui.jsx';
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

const ProcessSection = () => {
  const { process } = useContent('service');
  return (
    <section className="section-y relative overflow-hidden bg-bg-primary">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(40% 50% at 0% 10%, rgba(37,99,235,0.07), transparent 70%), radial-gradient(36% 46% at 100% 100%, rgba(110,77,246,0.07), transparent 70%)',
        }}
      />
      <div className="wrap relative">
        <SplitHeader eyebrow={process.eyebrow} headline={process.headline} accent="프로세스" />
        <motion.ol
          variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
          className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 md:gap-4 lg:grid-cols-4"
        >
          {process.steps.map((item, i) => {
            const Icon = STEP_ICONS[i % STEP_ICONS.length];
            const last = i === process.steps.length - 1;
            return (
              <motion.li
                key={item.step ?? i}
                variants={fadeInUp}
                className={`group relative overflow-hidden p-6 md:p-7 ${
                  last ? 'navy-panel rounded-[var(--radius-card)]' : 'card card-hover'
                }`}
              >
                <span
                  aria-hidden
                  className={`pointer-events-none absolute right-5 top-3 text-[56px] font-extrabold leading-none tracking-[-0.06em] tabular-nums transition-colors duration-500 ${
                    last ? 'text-white/[0.08]' : 'text-[#eef2f8] group-hover:text-accent-tint'
                  }`}
                >
                  {item.step ?? String(i + 1).padStart(2, '0')}
                </span>
                <span className={`relative mb-8 flex h-11 w-11 items-center justify-center rounded-xl shadow-[0_10px_20px_-10px_rgba(37,99,235,0.8)] ${
                  last ? 'bg-white text-accent-primary' : 'bg-accent-primary text-white'
                }`}>
                  <Icon size={20} strokeWidth={2.1} />
                </span>
                <h3 className={`relative text-[18px] font-bold tracking-[-0.03em] md:text-[19px] ${last ? 'text-white' : 'text-text-primary'}`}>
                  {item.title}
                </h3>
                <p className={`relative mt-2 text-[14.5px] leading-relaxed ${last ? 'text-white/70' : 'text-text-secondary'}`}>{item.desc}</p>
              </motion.li>
            );
          })}
        </motion.ol>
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
