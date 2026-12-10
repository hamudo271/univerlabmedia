import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import { SectionHeader, FinalCta, EASE, fadeInUp, stagger } from '../components/common/ui.jsx';
import { ServiceHeroViz } from '../components/service/visuals.jsx';
import { useContent } from '../context/ContentContext.jsx';

const toNumber = (price) => Number(String(price).replace(/[^\d]/g, '')) || 0;

/** Cheapest plan price, formatted like the table ("330,000"). */
const priceRange = (plans = []) => {
  const nums = plans.map((p) => toNumber(p.price)).filter(Boolean);
  if (!nums.length) return null;
  return { min: Math.min(...nums).toLocaleString('ko-KR') };
};

/** Split "에디터 1인 / 전문 기획 1인" into separate lines for the list. */
const featureLines = (features = []) =>
  features.flatMap((f) => String(f.value).split('/').map((t) => t.trim()).filter(Boolean));

/** Head-count across "N인" lines — drawn as the plan's crew. */
const crewSize = (lines) =>
  lines.reduce((n, t) => {
    const hit = /(\d+)\s*인$/.exec(t);
    return n + (hit ? Number(hit[1]) : 0);
  }, 0);

function PlanCard({ plan, shared }) {
  const lines = featureLines(plan.features);
  const crew = crewSize(lines);
  const shown = Math.min(crew, 6);
  return (
    <motion.div
      variants={fadeInUp}
      className="flex flex-col rounded-[22px] bg-white p-7 shadow-[var(--shadow-card)] transition-[box-shadow,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] md:p-8"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="h-card text-text-primary">{plan.name}</h3>
        <span className="mt-1 shrink-0 rounded-full bg-bg-soft px-2.5 py-1 text-[11.5px] font-bold text-text-muted">{plan.vat}</span>
      </div>
      <div className="mt-5 flex items-baseline gap-1.5">
        <span className="text-[clamp(30px,2.6vw,38px)] font-extrabold leading-none tracking-[-0.045em] text-text-primary tabular-nums">
          {shared.currencySymbol}{plan.price}
        </span>
        <span className="text-[15px] font-medium text-text-muted">{shared.priceUnit}</span>
      </div>

      {crew > 0 && (
        <div className="mt-6 flex items-center gap-3 rounded-2xl bg-bg-secondary px-4 py-3">
          <span className="flex -space-x-2" aria-hidden>
            {Array.from({ length: shown }).map((_, k) => (
              <span
                key={k}
                className="h-7 w-7 rounded-full bg-gradient-to-br from-[#7fa8ff] to-accent-primary ring-2 ring-white"
                style={{ opacity: 1 - k * 0.06 }}
              />
            ))}
          </span>
          <span className="whitespace-nowrap text-[13.5px] font-bold text-text-primary">
            전문 인력 <span className="text-accent-primary tabular-nums">{crew}인</span>
          </span>
        </div>
      )}

      <ul className="mb-8 mt-6 flex-grow space-y-2.5">
        {lines.map((t, j) => (
          <li key={j} className="flex items-start gap-2.5 text-[15px] text-text-secondary">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent-primary" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
      <Link to="/contact" className="btn btn-primary w-full">
        {shared.inquiryButton}
      </Link>
    </motion.div>
  );
}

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

  const index = services.items.indexOf(data);
  const range = priceRange(data.pricing);
  // "혹시 그거 아시나요?" opens every intro — lift it out as the hook line.
  const m = /^(.+?[?？])\s+(.*)$/s.exec(data.introText || '');
  const lede = m ? m[1] : '';
  const rest = m ? m[2] : data.introText;

  return (
    // key: the route param changes without unmounting this page. Without a
    // remount, plan cards that exist only on the new service (e.g. 3 → 6
    // plans) mount under an already-revealed grid and stay at opacity 0.
    <div key={data.id} className="bg-bg-primary">
      <SEO title={data.title} description={data.desc} path={`/service/${id}`} image={data.heroImage} />

      {/* Hero — copy on the left, the service drawn as a product scene on the right */}
      <section className="relative overflow-hidden bg-bg-primary pb-[clamp(64px,8vw,120px)] pt-[calc(76px+clamp(48px,7vw,96px))]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[600px]"
          style={{
            background:
              'radial-gradient(46% 62% at 10% 0%, rgba(37,99,235,0.10), transparent 70%), radial-gradient(38% 52% at 94% 6%, rgba(110,77,246,0.08), transparent 72%)',
          }}
        />
        <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div className="min-w-0">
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
            <motion.div
              initial="hidden" animate="visible" variants={fadeInUp} transition={{ delay: 0.2 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <Link to="/contact" className="btn btn-primary">
                {shared.inquiryButton} <ArrowRight size={18} />
              </Link>
              <a href="#pricing" className="btn btn-secondary">
                {shared.pricingHeadline}
              </a>
            </motion.div>
            {/* the plan range, read straight off the price table */}
            {range && (
              <motion.dl
                initial="hidden" animate="visible" variants={fadeInUp} transition={{ delay: 0.28 }}
                className="mt-10 flex max-w-md divide-x divide-border-primary border-t border-border-primary pt-6"
              >
                <div className="pr-6">
                  <dt className="text-[12.5px] font-semibold text-text-muted">{shared.pricingHeadline}</dt>
                  <dd className="m-0 mt-1 text-[17px] font-extrabold tracking-[-0.03em] text-text-primary tabular-nums">
                    {shared.currencySymbol}{range.min}~
                  </dd>
                </div>
                <div className="pl-6">
                  <dt className="text-[12.5px] font-semibold text-text-muted">플랜</dt>
                  <dd className="m-0 mt-1 text-[17px] font-extrabold tracking-[-0.03em] text-text-primary tabular-nums">
                    {data.pricing.length}가지
                  </dd>
                </div>
              </motion.dl>
            )}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.1 }}
            className="min-w-0"
          >
            <ServiceHeroViz id={data.id} index={index} />
          </motion.div>
        </div>
      </section>

      {/* Intro — the question on the left, the answer on the right */}
      <section className="section-y bg-bg-secondary">
        <div className="wrap">
          <div className="card grid gap-8 p-7 sm:p-10 md:grid-cols-[1fr_1.15fr] md:gap-14 md:p-14">
            <div>
              <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-primary text-[26px] font-extrabold leading-none text-white shadow-[var(--shadow-cta)]" aria-hidden>
                ?
              </span>
              <motion.h2
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                className="text-[clamp(26px,3vw,40px)] font-extrabold leading-[1.25] tracking-[-0.04em] text-text-primary"
              >
                {data.introTitle}
              </motion.h2>
            </div>
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} transition={{ delay: 0.12 }}
              className="md:border-l md:border-border-primary md:pl-14"
            >
              {lede && <p className="mb-4 text-[18px] font-bold tracking-[-0.03em] text-accent-primary">{lede}</p>}
              <p className="whitespace-pre-line text-[16.5px] leading-[1.85] text-text-secondary">{rest}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing — plans in a lit panel; each shows the crew it puts on the job */}
      <section id="pricing" className="section-y scroll-mt-20 bg-bg-primary">
        <div className="wrap">
          <SectionHeader eyebrow={shared.pricingEyebrow} headline={shared.pricingHeadline} center />
          <div
            className="rounded-[var(--radius-panel)] p-3 shadow-[0_0_0_1px_rgba(37,99,235,0.08),0_40px_80px_-48px_rgba(37,99,235,0.35)] sm:p-5 md:p-8"
            style={{ background: 'linear-gradient(160deg, #eef4ff 0%, #f6f8fc 45%, #f1eefe 100%)' }}
          >
            <motion.div
              variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3"
            >
              {data.pricing.map((plan, i) => (
                <PlanCard key={i} plan={plan} shared={shared} />
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <FinalCta />
    </div>
  );
};

export default ServiceDetail;
