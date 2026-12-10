import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { PageHero, FinalCta, fadeInUp, stagger } from '../components/common/ui.jsx';
import { useContent } from '../context/ContentContext.jsx';

const PackageCard = ({ pkg, sectionLabels, featured }) => (
  <motion.div
    variants={fadeInUp}
    className={`group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] p-8 md:p-9 ${
      featured
        ? 'navy-panel shadow-[0_30px_60px_-30px_rgba(10,21,48,0.55)]'
        : 'bg-bg-secondary transition-[background-color,box-shadow,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:bg-bg-elevated hover:shadow-[var(--shadow-lift)]'
    }`}
  >
    {featured && (
      <span className="absolute right-6 top-6 rounded-full bg-white px-3 py-1 text-[11px] font-extrabold tracking-[0.04em] text-accent-primary">
        BEST
      </span>
    )}
    <h4 className={`h-card relative mb-4 pr-16 ${featured ? 'text-white' : 'text-text-primary'}`}>{pkg.title}</h4>
    <div className={`relative mb-6 space-y-1 text-[14px] ${featured ? 'text-white/65' : 'text-text-muted'}`}>
      <p>{sectionLabels.staffLabel} {pkg.staff}</p>
      <p>{sectionLabels.periodLabel} {pkg.period}</p>
    </div>
    <ul className={`relative flex-1 space-y-2.5 border-t pt-6 ${featured ? 'border-white/12' : 'border-border-primary'}`}>
      {pkg.features.map((feat, j) => (
        <li key={j} className={`flex items-start gap-2.5 text-[14.5px] ${featured ? 'text-white/85' : 'text-text-secondary'}`}>
          <CheckCircle2 size={17} className={`mt-0.5 shrink-0 ${featured ? 'text-accent-soft' : 'text-accent-primary'}`} />
          {feat.value}
        </li>
      ))}
    </ul>
    <Link
      to="/contact"
      className={`btn relative mt-8 w-full ${featured ? 'btn-white' : 'btn-secondary'}`}
    >
      상담 신청하기 <ArrowRight size={16} />
    </Link>
  </motion.div>
);

const PackageGrid = ({ title, sectionLabels, packages }) => (
  <div>
    <motion.h3
      initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
      className="mb-8 text-[clamp(24px,2.4vw,32px)] font-extrabold tracking-[-0.04em] text-text-primary"
    >
      {title}
    </motion.h3>
    <motion.div
      variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
      className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-3 lg:gap-5"
    >
      {packages.map((pkg, i) => (
        <PackageCard key={i} pkg={pkg} sectionLabels={sectionLabels} featured={i === 0} />
      ))}
    </motion.div>
  </div>
);

const Pricing = () => {
  const { seo, hero, videoSection, shortformSection } = useContent('pricing');
  const labels = { staffLabel: videoSection.staffLabel, periodLabel: videoSection.periodLabel };

  return (
    <div className="bg-bg-primary">
      <SEO title={seo.title} description={seo.description} path="/pricing" />

      <PageHero eyebrow={hero.eyebrow} title={hero.headline} accent="올인원 패키지" subhead={hero.subhead} />

      <section className="bg-bg-primary pb-[clamp(56px,7vw,96px)]">
        <div className="wrap space-y-16 md:space-y-24">
          <PackageGrid title={videoSection.title} sectionLabels={labels} packages={videoSection.packages} />
          <PackageGrid title={shortformSection.title} sectionLabels={labels} packages={shortformSection.packages} />
        </div>
      </section>

      <FinalCta />
    </div>
  );
};

export default Pricing;
