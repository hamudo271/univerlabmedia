import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import SEO from '../components/SEO';
import { PageHero, SectionHeader, FinalCta, ServiceCards, ProcessTimeline, fadeInUp, stagger } from '../components/common/ui.jsx';
import { useContent } from '../context/ContentContext.jsx';

const FailureSection = () => {
  const { failure } = useContent('service');
  return (
    <section className="section-y bg-bg-primary">
      <div className="wrap">
        <SectionHeader eyebrow={failure.eyebrow} headline={failure.headline} accent="실패" subhead={failure.subhead} />
        <motion.div
          variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5"
        >
          {failure.reasons.map((reason, i) => (
            <motion.div
              key={i} variants={fadeInUp}
              className="rounded-[var(--radius-card)] bg-bg-secondary p-8 md:p-10"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#fdecee] text-[#e5484d]">
                <AlertCircle size={24} />
              </div>
              <h3 className="h-card mb-3 text-text-primary">{reason.title}</h3>
              <p className="text-[15.5px] leading-relaxed text-text-secondary">{reason.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const PrinciplesSection = () => {
  const { principles } = useContent('service');
  return (
    <section className="section-y bg-bg-secondary">
      <div className="wrap">
        <SectionHeader eyebrow={principles.eyebrow} headline={principles.headline} accent="경영철칙" subhead={principles.subhead} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {principles.items.map((item, i) => (
            <motion.div
              key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="card flex gap-6 p-8 md:p-10"
            >
              <span className="text-[44px] font-extrabold leading-none tracking-[-0.05em] text-accent-primary tabular-nums md:text-[52px]">{item.num}</span>
              <div>
                <h3 className="h-card mb-2.5 text-text-primary">{item.title}</h3>
                <p className="text-[15.5px] leading-relaxed text-text-secondary">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProcessSection = () => {
  const { process } = useContent('service');
  return (
    <section className="section-y bg-bg-primary">
      <div className="wrap">
        <SectionHeader eyebrow={process.eyebrow} headline={process.headline} accent="프로세스" center />
        <ProcessTimeline steps={process.steps} />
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
