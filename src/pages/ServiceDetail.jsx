import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import { SectionHeader, FinalCta, EASE, fadeInUp, stagger } from '../components/common/ui.jsx';
import { useContent } from '../context/ContentContext.jsx';

const ServiceDetail = () => {
  const { id } = useParams();
  const { shared, services } = useContent('serviceDetail');
  const data = services.items.find((s) => s.id === id);

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg-primary px-6 pt-20 text-text-primary">
        <SEO title={shared.notFoundTitle} path={`/service/${id}`} noIndex />
        <div className="text-center">
          <h2 className="h-section mb-6">{shared.notFoundTitle}</h2>
          <Link to="/service" className="btn btn-secondary">{shared.notFoundLink}</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-bg-primary">
      <SEO title={data.title} description={data.desc} path={`/service/${id}`} image={data.heroImage} />

      {/* Hero — copy on the left, the service image as a framed panel on the right */}
      <section className="relative overflow-hidden bg-bg-primary pb-[clamp(56px,7vw,104px)] pt-[calc(76px+clamp(48px,7vw,96px))]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px]"
          style={{
            background:
              'radial-gradient(46% 62% at 10% 0%, rgba(37,99,235,0.10), transparent 70%), radial-gradient(38% 52% at 94% 6%, rgba(110,77,246,0.08), transparent 72%)',
          }}
        />
        <div className="wrap relative grid items-center gap-10 md:grid-cols-[1.05fr_1fr] md:gap-16">
          <div>
            <motion.span initial="hidden" animate="visible" variants={fadeInUp} className="eyebrow mb-7">
              {data.subtitle}
            </motion.span>
            <motion.h1 initial="hidden" animate="visible" variants={fadeInUp} className="h-display text-text-primary">
              {data.title}
            </motion.h1>
            <motion.p
              initial="hidden" animate="visible" variants={fadeInUp} transition={{ delay: 0.12 }}
              className="lead mt-6 max-w-xl text-text-secondary"
            >
              {data.desc}
            </motion.p>
            <motion.div initial="hidden" animate="visible" variants={fadeInUp} transition={{ delay: 0.2 }}>
              <Link to="/contact" className="btn btn-primary mt-9">
                {shared.inquiryButton} <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
          {data.heroImage && (
            <motion.div
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.1 }}
              className="relative"
            >
              <div
                aria-hidden
                className="absolute -inset-6 rounded-[48px] opacity-90 blur-2xl"
                style={{ background: 'radial-gradient(60% 60% at 60% 50%, rgba(37,99,235,0.18), rgba(110,77,246,0.10) 55%, transparent 78%)' }}
              />
              <img
                src={data.heroImage}
                alt=""
                aria-hidden
                className="relative aspect-[4/3] w-full rounded-[var(--radius-card)] object-cover shadow-[var(--shadow-lift)]"
              />
            </motion.div>
          )}
        </div>
      </section>

      {/* Intro split */}
      <section className="section-y bg-bg-secondary">
        <div className="wrap grid items-start gap-8 md:grid-cols-2 md:gap-16">
          <motion.h2
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="text-[clamp(26px,3vw,40px)] font-extrabold leading-snug tracking-[-0.04em] text-text-primary"
          >
            {data.introTitle}
          </motion.h2>
          <motion.p
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} transition={{ delay: 0.12 }}
            className="lead whitespace-pre-line text-text-secondary"
          >
            {data.introText}
          </motion.p>
        </div>
      </section>

      {/* Pricing */}
      <section className="section-y bg-bg-primary">
        <div className="wrap">
          <SectionHeader eyebrow={shared.pricingEyebrow} headline={shared.pricingHeadline} center />
          <motion.div
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5"
          >
            {data.pricing.map((plan, i) => (
              <motion.div
                key={i} variants={fadeInUp}
                className="flex flex-col rounded-[var(--radius-card)] bg-bg-secondary p-8 transition-[background-color,box-shadow,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:bg-bg-elevated hover:shadow-[var(--shadow-lift)] md:p-9"
              >
                <h3 className="h-card mb-1 text-text-primary">{plan.name}</h3>
                <span className="mb-6 block text-[13px] text-text-muted">{plan.vat}</span>
                <div className="mb-8 flex items-baseline gap-1.5">
                  <span className="text-[40px] font-extrabold leading-none tracking-[-0.04em] text-text-primary tabular-nums">
                    {shared.currencySymbol}{plan.price}
                  </span>
                  <span className="text-[15px] font-medium text-text-muted">{shared.priceUnit}</span>
                </div>
                <ul className="mb-10 flex-grow space-y-3 border-t border-border-primary pt-6">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3 text-[15px] text-text-secondary">
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent-primary" />
                      <span>{feature.value}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn btn-primary w-full">
                  {shared.inquiryButton}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <FinalCta />
    </div>
  );
};

export default ServiceDetail;
