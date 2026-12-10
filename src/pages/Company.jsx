import React from 'react';
import { motion } from 'framer-motion';
import { Target, Zap, Users, BarChart3 } from 'lucide-react';
import SEO from '../components/SEO';
import { PageHero, SectionHeader, FinalCta, ServiceCards, Accented, fadeInUp, stagger } from '../components/common/ui.jsx';
import { Well } from '../components/common/visuals.jsx';
import { ScopeViz, EssenceViz, TrendViz, TeamGrowthViz, TeamTool } from '../components/company/visuals.jsx';
import { useContent } from '../context/ContentContext.jsx';

const teamIcons = [Target, Zap, Users, BarChart3];

const Company = () => {
  const { seo, hero, whyObsessed, teamwork, team } = useContent('company');
  const { brandIntro } = useContent('home');
  const heroStat = brandIntro?.stats?.[0];

  const valueCards = [
    { title: whyObsessed.card1Title, strong: whyObsessed.card1Strong, body: whyObsessed.card1Body, Viz: EssenceViz },
    { title: whyObsessed.card2Title, strong: whyObsessed.card2Strong, body: whyObsessed.card2Body, Viz: TrendViz },
  ];

  return (
    <div className="bg-bg-primary">
      <SEO title={seo.title} description={seo.description} path="/company" />

      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.headline}
        accent="말이 아닌"
        subhead={hero.subhead}
        aside={<ScopeViz stat={heroStat} />}
      />

      {/* Why obsessed — core values */}
      <section className="section-y bg-bg-secondary">
        <div className="wrap">
          <div className="mb-12 grid gap-5 md:mb-16 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-12">
            <motion.h2
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="h-section text-text-primary"
            >
              <Accented text={whyObsessed.headline} accent="집착" />
            </motion.h2>
            <motion.p
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="lead text-text-secondary"
            >
              {whyObsessed.subhead}
            </motion.p>
          </div>
          <motion.div
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5"
          >
            {valueCards.map((c, i) => (
              <motion.div key={i} variants={fadeInUp} className="card card-hover overflow-hidden">
                <Well className="h-[200px] md:h-[240px]">
                  <c.Viz />
                </Well>
                <div className="p-7 md:p-10">
                  <h3 className="text-[clamp(22px,2vw,28px)] font-extrabold tracking-[-0.04em] text-text-primary">{c.title}</h3>
                  <p className="mt-4 text-[16px] font-bold leading-snug tracking-[-0.02em] text-accent-strong md:text-[17px]">{c.strong}</p>
                  <p className="mt-3 text-[15.5px] leading-[1.75] text-text-secondary">{c.body}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Teamwork statement — the one dark moment on the page */}
      <section className="bg-bg-primary pt-[clamp(64px,8vw,120px)]">
        <div className="wrap">
          <div className="navy-panel grid items-center gap-10 rounded-[var(--radius-panel)] px-7 py-14 sm:px-12 md:grid-cols-[1.1fr_1fr] md:gap-12 md:px-16 md:py-20">
            <div>
              <motion.h2
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                className="h-section text-white"
              >
                {teamwork.headline}
              </motion.h2>
              <motion.p
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                className="lead mt-6 whitespace-pre-line text-white/70"
              >
                {teamwork.subhead}
              </motion.p>
            </div>
            <TeamGrowthViz roles={team.members.map((m) => m.role)} />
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
                  className="card card-hover flex flex-col overflow-hidden ring-1 ring-[rgba(2,32,71,0.05)]"
                >
                  <Well className="h-[140px]">
                    <TeamTool index={i} />
                  </Well>
                  <div className="flex-1 p-6 md:p-7">
                    <div className="mb-3 flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-tint text-accent-primary">
                        <Icon size={16} />
                      </span>
                      <h3 className="text-[19px] font-bold tracking-[-0.03em] text-text-primary">{member.role}</h3>
                    </div>
                    <p className="text-[15px] leading-relaxed text-text-secondary">{member.desc}</p>
                  </div>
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
