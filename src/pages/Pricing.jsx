import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Clock, Film, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { PageHero, FinalCta, EASE, fadeInUp, stagger } from '../components/common/ui.jsx';
import { useContent } from '../context/ContentContext.jsx';

/** "에디터 2인 / 전문 기획 1인" → ["에디터 2인", "전문 기획 1인"] */
const staffLines = (staff = '') => String(staff).split('/').map((t) => t.trim()).filter(Boolean);
const crewSize = (lines) =>
  lines.reduce((n, t) => {
    const hit = /(\d+)\s*인$/.exec(t);
    return n + (hit ? Number(hit[1]) : 0);
  }, 0);

/** Hero aside — the monthly cap from the subhead, drawn as twenty slots. */
const QuotaViz = ({ groups }) => (
  <div aria-hidden className="relative mx-auto w-full max-w-[520px] lg:ml-auto">
    <div
      className="absolute -inset-8 -z-10 rounded-[56px] opacity-90 blur-3xl"
      style={{ background: 'radial-gradient(55% 55% at 55% 50%, rgba(59,124,245,0.24), rgba(110,77,246,0.12) 60%, transparent 80%)' }}
    />
    <div className="navy-panel rounded-[28px] p-6 sm:p-8">
      <div className="mb-6 flex items-center justify-between">
        <span className="text-[12px] font-bold tracking-[0.08em] text-accent-soft">MONTHLY</span>
        <span className="rounded-full bg-white/[0.08] px-3 py-1 text-[12px] font-bold text-white ring-1 ring-white/10">매월 20건 한정</span>
      </div>
      <div className="grid grid-cols-10 gap-1.5 sm:gap-2">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: EASE, delay: 0.3 + i * 0.035 }}
            className="aspect-square rounded-md bg-gradient-to-br from-[#7fa8ff] to-accent-primary shadow-[0_6px_14px_-8px_rgba(59,124,245,0.9)]"
          />
        ))}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-2.5">
        {groups.map((g) => (
          <div key={g.title} className="glass-tile flex items-center gap-3 rounded-2xl px-4 py-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-primary text-white">
              <g.icon size={17} />
            </span>
            <span className="min-w-0">
              <span className="block text-[13.5px] font-bold leading-snug text-white">{g.title}</span>
              <span className="text-[12px] font-semibold text-accent-soft tabular-nums">{g.count}종</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const PackageCard = ({ pkg, sectionLabels, featured }) => {
  const staff = staffLines(pkg.staff);
  const crew = crewSize(staff);
  const shown = Math.min(crew, 6);
  const tone = featured
    ? { title: 'text-white', sub: 'text-white/60', body: 'text-white/85', line: 'border-white/12', chip: 'bg-white/[0.07] ring-1 ring-white/10', check: 'text-accent-soft' }
    : { title: 'text-text-primary', sub: 'text-text-muted', body: 'text-text-secondary', line: 'border-border-primary', chip: 'bg-bg-secondary', check: 'text-accent-primary' };

  return (
    <motion.div
      variants={fadeInUp}
      className={`relative flex h-full flex-col overflow-hidden rounded-[22px] p-7 md:p-8 ${
        featured
          ? 'navy-panel shadow-[0_30px_60px_-30px_rgba(10,21,48,0.6)]'
          : 'bg-white shadow-[var(--shadow-card)] transition-[box-shadow,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]'
      }`}
    >
      {featured && (
        <span className="absolute right-6 top-6 rounded-full bg-white px-3 py-1 text-[11px] font-extrabold tracking-[0.04em] text-accent-primary">
          BEST
        </span>
      )}
      <h4 className={`h-card relative pr-16 ${tone.title}`}>{pkg.title}</h4>

      {/* crew + period */}
      <div className={`relative mt-5 rounded-2xl px-4 py-3.5 ${tone.chip}`}>
        <div className="flex items-center gap-3">
          {crew > 0 && (
            <span className="flex -space-x-2" aria-hidden>
              {Array.from({ length: shown }).map((_, k) => (
                <span
                  key={k}
                  className={`h-6 w-6 rounded-full bg-gradient-to-br from-[#7fa8ff] to-accent-primary ring-2 ${featured ? 'ring-[#0c1433]' : 'ring-white'}`}
                />
              ))}
            </span>
          )}
          <span className={`text-[13px] font-bold ${tone.title}`}>
            {sectionLabels.staffLabel} <span className={featured ? 'text-accent-soft' : 'text-accent-primary'}>{crew}인</span>
          </span>
        </div>
        <p className={`mt-2 text-[12.5px] leading-relaxed ${tone.sub}`}>{staff.join(' · ')}</p>
        <p className={`mt-2.5 flex items-center gap-1.5 border-t pt-2.5 text-[13px] font-semibold ${tone.line} ${tone.title}`}>
          <Clock size={14} className={tone.check} />
          {sectionLabels.periodLabel} {pkg.period}
        </p>
      </div>

      <ul className="relative mt-6 flex-1 space-y-2.5">
        {pkg.features.map((feat, j) => (
          <li key={j} className={`flex items-start gap-2.5 text-[14.5px] ${tone.body}`}>
            <CheckCircle2 size={17} className={`mt-0.5 shrink-0 ${tone.check}`} />
            {feat.value}
          </li>
        ))}
      </ul>
      <Link to="/contact" className={`btn relative mt-8 w-full ${featured ? 'btn-white' : 'btn-primary'}`}>
        상담 신청하기 <ArrowRight size={16} />
      </Link>
    </motion.div>
  );
};

const PackageGrid = ({ title, icon: Icon, sectionLabels, packages }) => (
  <div>
    <div className="mb-6 flex items-center gap-3 md:mb-8">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-primary text-white shadow-[0_10px_20px_-10px_rgba(37,99,235,0.8)]" aria-hidden>
        <Icon size={20} />
      </span>
      <motion.h3
        initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
        className="text-[clamp(24px,2.4vw,32px)] font-extrabold tracking-[-0.04em] text-text-primary"
      >
        {title}
      </motion.h3>
      <span className="rounded-full bg-white px-3 py-1 text-[13px] font-bold text-text-muted ring-1 ring-[rgba(2,32,71,0.08)] tabular-nums">
        {packages.length}종
      </span>
    </div>
    <div
      className="rounded-[var(--radius-panel)] p-3 shadow-[0_0_0_1px_rgba(37,99,235,0.08),0_40px_80px_-48px_rgba(37,99,235,0.35)] sm:p-5 md:p-6"
      style={{ background: 'linear-gradient(160deg, #eef4ff 0%, #f6f8fc 45%, #f1eefe 100%)' }}
    >
      <motion.div
        variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3"
      >
        {packages.map((pkg, i) => (
          <PackageCard key={pkg.title} pkg={pkg} sectionLabels={sectionLabels} featured={i === 0} />
        ))}
      </motion.div>
    </div>
  </div>
);

const Pricing = () => {
  const { seo, hero, videoSection, shortformSection } = useContent('pricing');
  const labels = { staffLabel: videoSection.staffLabel, periodLabel: videoSection.periodLabel };
  const groups = [
    { title: videoSection.title, count: videoSection.packages.length, icon: Film },
    { title: shortformSection.title, count: shortformSection.packages.length, icon: Smartphone },
  ];

  return (
    <div className="bg-bg-primary">
      <SEO title={seo.title} description={seo.description} path="/pricing" />

      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.headline}
        accent="올인원 패키지"
        subhead={hero.subhead}
        aside={<QuotaViz groups={groups} />}
      />

      <section className="bg-bg-primary pb-[clamp(56px,7vw,96px)] pt-[clamp(24px,4vw,48px)]">
        <div className="wrap space-y-16 md:space-y-24">
          <PackageGrid title={videoSection.title} icon={Film} sectionLabels={labels} packages={videoSection.packages} />
          <PackageGrid title={shortformSection.title} icon={Smartphone} sectionLabels={labels} packages={shortformSection.packages} />
        </div>
      </section>

      <FinalCta />
    </div>
  );
};

export default Pricing;
