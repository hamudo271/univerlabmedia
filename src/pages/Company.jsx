import React from 'react';
import { motion } from 'framer-motion';
import { Target, Zap, Users, BarChart3, Sparkles } from 'lucide-react';
import SEO from '../components/SEO';
import { PageHero, SectionHeader, FinalCta, ServiceCards, fadeInUp, stagger } from '../components/common/ui.jsx';
import { useContent } from '../context/ContentContext.jsx';

const teamIcons = [Target, Zap, Users, BarChart3];

const Company = () => {
  const { seo, hero, whyObsessed, teamwork, team } = useContent('company');

  const valueCards = [
    { title: whyObsessed.card1Title, strong: whyObsessed.card1Strong, body: whyObsessed.card1Body },
    { title: whyObsessed.card2Title, strong: whyObsessed.card2Strong, body: whyObsessed.card2Body },
  ];

  return (
    <div className="bg-bg-primary">
      <SEO title={seo.title} description={seo.description} path="/company" />

      <PageHero eyebrow={hero.eyebrow} title={hero.headline} accent="결과" subhead={hero.subhead} />

      {/* Why obsessed — core values */}
      <section className="section-y bg-bg-secondary">
        <div className="wrap">
          <SectionHeader headline={whyObsessed.headline} accent="집착" subhead={whyObsessed.subhead} />
          <motion.div
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5"
          >
            {valueCards.map((c, i) => (
              <motion.div key={i} variants={fadeInUp} className="card card-hover relative overflow-hidden p-8 md:p-10">
                <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-tint text-accent-primary">
                  <Sparkles size={22} />
                </div>
                <h3 className="h-card mb-4 text-text-primary">{c.title}</h3>
                <p className="text-[16px] leading-relaxed text-text-secondary md:text-[17px]">
                  <strong className="mb-2 block font-bold text-text-primary">{c.strong}</strong>
                  {c.body}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Teamwork statement — the one dark moment on the page */}
      <section className="bg-bg-primary pt-[clamp(64px,8vw,120px)]">
        <div className="wrap">
          <div className="navy-panel rounded-[var(--radius-panel)] px-7 py-16 sm:px-12 md:px-20 md:py-24">
            <motion.h2
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="h-section max-w-4xl text-white"
            >
              {teamwork.headline}
            </motion.h2>
            <motion.p
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="lead mt-6 max-w-3xl whitespace-pre-line text-white/70"
            >
              {teamwork.subhead}
            </motion.p>
          </div>
        </div>
      </section>

      {/* Team roles */}
      <section className="section-y bg-bg-primary">
        <div className="wrap">
          <SectionHeader eyebrow={team.eyebrow} headline={team.headline} accent="최고의 팀" />
          <motion.div
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
          >
            {team.members.map((member, i) => {
              const Icon = teamIcons[i % teamIcons.length];
              return (
                <motion.div
                  key={i} variants={fadeInUp}
                  className="rounded-[var(--radius-card)] bg-bg-secondary p-7 transition-colors duration-300 hover:bg-bg-soft md:p-8"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-accent-primary shadow-[var(--shadow-card)]">
                    <Icon size={24} />
                  </div>
                  <h3 className="mb-2.5 text-[19px] font-bold tracking-[-0.03em] text-text-primary">{member.role}</h3>
                  <p className="text-[15px] leading-relaxed text-text-secondary">{member.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <ServiceCards withMore />

      <FinalCta />
    </div>
  );
};

export default Company;
