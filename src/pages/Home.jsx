import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Play,
  Star,
  MessagesSquare,
  FileText,
  CalendarDays,
  Camera,
  Clapperboard,
  RefreshCw,
  Rocket,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import HeroSlider from '../components/home/HeroSlider.jsx';
import ScarcityBar from '../components/home/ScarcityBar.jsx';
import ColumnHighlights from '../components/home/ColumnHighlights.jsx';
import {
  EASE,
  fadeInUp,
  stagger,
  Accented,
  SectionHeader,
  FinalCta,
  ServiceCards,
  VideoLightbox,
  FaqSection,
} from '../components/common/ui.jsx';
import { Well, TransparencyViz, FocusViz } from '../components/common/visuals.jsx';
import { useContent } from '../context/ContentContext.jsx';

/** Ring gauge drawn once on load; the value sits in the middle. */
function Ring({ children, anchor, delay }) {
  return (
    <div className="relative mx-auto flex h-[104px] w-[104px] items-center justify-center sm:h-[132px] sm:w-[132px] md:h-[148px] md:w-[148px]">
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
        <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
        <motion.circle
          cx="60" cy="60" r="52" fill="none" strokeWidth="6" strokeLinecap="round"
          stroke={anchor ? '#7fa8ff' : 'url(#ring-grad)'}
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: EASE, delay }}
        />
      </svg>
      <span
        className="absolute inset-3 rounded-full"
        style={{ background: 'radial-gradient(circle at 50% 35%, rgba(59,124,245,0.22), transparent 70%)' }}
        aria-hidden
      />
      {children}
    </div>
  );
}

/**
 * One evidence tile inside the navy panel. `anchor` is the copyright claim —
 * the one number a competitor cannot copy — and is lit in brand blue.
 * dt comes first in the markup (valid <dl>); flex-col-reverse keeps the
 * ring visually on top.
 */
function StatCard({ stat, anchor, i }) {
  return (
    <motion.div
      variants={fadeInUp}
      className={`glass-tile relative flex flex-col-reverse justify-end rounded-[22px] px-3 pb-6 pt-6 text-center sm:px-5 sm:pb-7 sm:pt-8 ${
        anchor ? 'ring-1 ring-accent-soft/40' : ''
      }`}
    >
      <div className="mt-5 sm:mt-6">
        <dt className="text-[14.5px] font-bold tracking-[-0.02em] text-white sm:text-[16px] md:text-[17px]">{stat.label}</dt>
        {stat.href ? (
          <Link
            to={stat.href}
            className="mt-1.5 inline-flex items-center gap-1 text-[13.5px] font-semibold text-accent-soft underline-offset-4 hover:underline"
          >
            {stat.note} <ArrowRight size={14} />
          </Link>
        ) : (
          stat.note && <span className="mt-1.5 block text-[13.5px] leading-snug text-white/55">{stat.note}</span>
        )}
      </div>
      <dd className="m-0">
        <Ring anchor={anchor} delay={0.2 + i * 0.12}>
          <span
            className={`relative text-[clamp(24px,2.6vw,38px)] font-extrabold leading-none tracking-[-0.045em] tabular-nums ${
              anchor ? 'text-accent-soft' : 'text-white'
            }`}
          >
            {stat.value}
          </span>
        </Ring>
      </dd>
    </motion.div>
  );
}

// ── Brand intro — claim on white, four evidence rings in a navy panel ──
const BrandIntro = () => {
  const { brandIntro } = useContent('home');
  const anchor = brandIntro.stats.findIndex((s) => s.value === '0건');

  return (
    <section className="section-y bg-bg-primary">
      <div className="wrap">
        <div className="grid gap-8 md:grid-cols-[1.1fr_1fr] md:items-end md:gap-16">
          <div>
            <motion.span initial="hidden" animate="visible" variants={fadeInUp} className="eyebrow mb-6">
              {brandIntro.eyebrow}
            </motion.span>
            <motion.h2
              initial="hidden" animate="visible" variants={fadeInUp}
              className="h-display whitespace-pre-line text-text-primary"
            >
              <Accented text={brandIntro.headline} accent={brandIntro.accent} />
            </motion.h2>
          </div>
          <motion.p initial="hidden" animate="visible" variants={fadeInUp} className="lead text-text-secondary">
            {brandIntro.body.replace(/\n/g, ' ')}
          </motion.p>
        </div>

        {/* 증거 — animate (not whileInView) so the proof never depends on an
            observer firing; a stuck reveal used to leave this band empty. */}
        <div className="navy-panel mt-12 rounded-[var(--radius-panel)] p-4 sm:p-6 md:mt-16 md:p-10">
          <svg width="0" height="0" className="absolute" aria-hidden>
            <defs>
              <linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#7fa8ff" />
                <stop offset="60%" stopColor="#3b7cf5" />
                <stop offset="100%" stopColor="#6e4df6" />
              </linearGradient>
            </defs>
          </svg>
          {/* dotted horizon — the WebsLab-family texture, kept low and quiet */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
            style={{
              backgroundImage: 'radial-gradient(rgba(127,168,255,0.35) 1px, transparent 1.2px)',
              backgroundSize: '14px 14px',
              maskImage: 'linear-gradient(180deg, transparent, #000 90%)',
              WebkitMaskImage: 'linear-gradient(180deg, transparent, #000 90%)',
              opacity: 0.5,
            }}
          />
          <motion.dl
            variants={stagger} initial="hidden" animate="visible"
            className="relative m-0 grid grid-cols-2 gap-2.5 sm:gap-3 md:gap-4 lg:grid-cols-4"
          >
            {brandIntro.stats.map((s, i) => (
              <StatCard key={s.label} stat={s} anchor={i === anchor} i={i} />
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
};

// ── Case showcase — one featured case, the rest around it ───────
const Cases = ({ onPlay }) => {
  const { cases } = useContent('home');
  const [first, ...rest] = cases.items;
  const small = rest.slice(0, 7);
  return (
    <section className="section-y bg-bg-secondary">
      <div className="wrap">
        <SectionHeader
          eyebrow={cases.eyebrow} headline={cases.headline} accent={cases.accent} subhead={cases.subhead}
        />
        <motion.div
          variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4 lg:gap-5"
        >
          {first && (
            <motion.button
              variants={fadeInUp}
              onClick={() => onPlay(first.videoId)}
              aria-label={`${first.tag} 제작 사례 영상 보기`}
              className="group relative col-span-2 aspect-video overflow-hidden rounded-[24px] bg-navy text-left shadow-[var(--shadow-lift)] lg:row-span-2 lg:aspect-auto"
            >
              <img
                src={`https://img.youtube.com/vi/${first.videoId}/maxresdefault.jpg`}
                onError={(e) => { e.currentTarget.src = `https://img.youtube.com/vi/${first.videoId}/hqdefault.jpg`; }}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#050b1f]/85 via-[#050b1f]/10 to-transparent" />
              <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1.5 text-[12px] font-bold text-text-primary">
                {first.tag}
              </span>
              <span className="absolute bottom-5 left-5 flex items-center gap-3 md:bottom-7 md:left-7">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-[0_12px_28px_-8px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-110">
                  <Play size={20} className="ml-0.5 fill-accent-primary text-accent-primary" />
                </span>
                <span className="text-[15px] font-bold text-white">대표 사례 보기</span>
              </span>
            </motion.button>
          )}
          {small.map((c, i) => (
            <motion.button
              key={c.videoId + i} variants={fadeInUp}
              onClick={() => onPlay(c.videoId)}
              aria-label={`${c.tag} 제작 사례 영상 보기`}
              className="group relative aspect-video overflow-hidden rounded-[18px] bg-navy text-left shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
            >
              <img
                src={`https://img.youtube.com/vi/${c.videoId}/hqdefault.jpg`}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#050b1f]/60 via-transparent to-transparent" />
              <span className="absolute left-2.5 top-2.5 rounded-full bg-white/95 px-2 py-0.5 text-[11px] font-bold text-text-primary">
                {c.tag}
              </span>
              <span className="absolute bottom-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition-colors duration-300 group-hover:bg-accent-primary">
                <Play size={14} className="ml-0.5 fill-white text-white" />
              </span>
            </motion.button>
          ))}
          <motion.div variants={fadeInUp}>
            <Link
              to={cases.morePath}
              className="group flex aspect-video h-full w-full flex-col justify-between rounded-[18px] bg-navy p-4 text-white transition-colors duration-300 hover:bg-[#13224d] md:p-5"
            >
              <span className="text-[12px] font-bold tracking-[0.04em] text-accent-soft">PORTFOLIO</span>
              <span className="flex items-end justify-between gap-2">
                <span className="text-[15px] font-bold leading-snug md:text-[17px]">{cases.moreLabel}</span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors duration-300 group-hover:bg-accent-primary">
                  <ArrowRight size={16} />
                </span>
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// ── Partner logo wall — hairline grid ──────────────────────────
const Partners = () => {
  const { partners } = useContent('home');
  const items = partners.items;
  // pad to a multiple of 6 so the 2/3/6-column grids never show a gap cell
  const pad = (6 - (items.length % 6)) % 6;
  return (
    <section className="bg-bg-primary py-[clamp(72px,8vw,120px)]">
      <div className="wrap">
        <div className="mb-10 flex flex-col items-start justify-between gap-5 md:mb-12 md:flex-row md:items-end">
          <div>
            <motion.span
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="eyebrow mb-5"
            >
              {partners.eyebrow}
            </motion.span>
            <motion.h2
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="whitespace-pre-line text-[clamp(24px,2.6vw,36px)] font-extrabold leading-tight tracking-[-0.04em] text-text-primary"
            >
              <Accented text={partners.headline} accent={partners.accent} />
            </motion.h2>
          </div>
        </div>
        <motion.div
          variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] bg-[#e9ecf0] ring-1 ring-[#e9ecf0] sm:grid-cols-3 lg:grid-cols-6"
        >
          {items.map((p, i) => (
            <motion.div key={i} variants={fadeInUp} className="flex h-24 items-center justify-center bg-white px-4 md:h-28">
              {/* Trimmed assets + fixed height + multiply blend = uniform optical
                  weight even for logos with baked-in white backgrounds. */}
              <img
                src={p.src}
                alt={p.name}
                loading="lazy"
                className="h-7 w-auto max-w-[140px] object-contain opacity-60 grayscale mix-blend-multiply transition-[opacity,filter] duration-300 hover:opacity-100 hover:grayscale-0 md:h-8"
              />
            </motion.div>
          ))}
          {Array.from({ length: pad }).map((_, i) => (
            <div key={`pad-${i}`} className="h-24 bg-white md:h-28" aria-hidden />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// ── Testimonials carousel ───────────────────────────────────────
const Testimonials = () => {
  const { testimonials } = useContent('home');
  const items = testimonials.items;
  const [page, setPage] = useState(0);
  const perPage = 3;
  const pages = Math.ceil(items.length / perPage);
  const shown = items.slice(page * perPage, page * perPage + perPage);

  return (
    <section className="section-y bg-bg-secondary">
      <div className="wrap">
        <SectionHeader
          eyebrow={testimonials.eyebrow} headline={testimonials.headline} accent={testimonials.accent} center
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          <AnimatePresence mode="wait">
            {shown.map((t, i) => (
              <motion.figure
                key={page + '-' + i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                className="card m-0 flex flex-col p-7 md:p-8"
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-tint text-base font-extrabold text-accent-primary">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-text-primary">{t.name}</div>
                      <div className="flex items-center gap-0.5 text-[#ffb020]" aria-label={`별점 ${t.rating.toFixed(1)}점`}>
                        {Array.from({ length: 5 }).map((_, s) => (
                          <Star key={s} size={13} className="fill-[#ffb020]" aria-hidden />
                        ))}
                        <span className="ml-1 text-xs font-semibold tabular-nums text-text-muted">
                          {t.rating.toFixed(1)}
                        </span>
                      </div>
                    </div>
                  </div>
                  {t.brand && <img src={t.brand} alt="" className="max-h-6 w-auto object-contain opacity-70" />}
                </div>
                <blockquote className="m-0 text-[15px] leading-relaxed text-text-secondary">{t.body}</blockquote>
              </motion.figure>
            ))}
          </AnimatePresence>
        </div>

        {pages > 1 && (
          <div className="mt-10 flex justify-center gap-2">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                aria-label={`후기 페이지 ${i + 1}`}
                aria-current={i === page ? 'true' : undefined}
                className="flex h-8 items-center px-1"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-500 ease-[var(--ease-out-expo)] ${
                    i === page ? 'w-8 bg-accent-primary' : 'w-2 bg-[#d1d6db]'
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

// ── Stylized browser mockups for growth steps ───────────────────
// Each step gets its own scene so the section reads as five distinct
// proofs instead of one repeated placeholder chart.

/** Shared browser-chrome shell. */
const MockShell = ({ label, children }) => (
  <div className="relative w-full overflow-hidden rounded-[20px] bg-bg-elevated shadow-[0_1px_2px_rgba(0,27,55,0.04),0_32px_64px_-32px_rgba(0,27,55,0.28),0_0_0_1px_rgba(2,32,71,0.06)]">
    <div className="flex items-center gap-1.5 border-b border-[rgba(2,32,71,0.06)] bg-bg-secondary px-4 py-3">
      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      {label && (
        <span className="ml-3 rounded-md bg-bg-primary px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-text-muted">
          {label}
        </span>
      )}
    </div>
    <div className="p-6">{children}</div>
  </div>
);

/** Step 1 — 직접 운영 채널 대시보드 (11만 / 3만 / 1만). */
const MockChannels = () => (
  <MockShell label="Channel Dashboard">
    <div className="space-y-3">
      {[
        { subs: '11만', w: 'w-full' },
        { subs: '3만', w: 'w-2/3' },
        { subs: '1만', w: 'w-2/5' },
      ].map((c, i) => (
        <div key={i} className="flex items-center gap-4 rounded-xl bg-bg-secondary px-4 py-3.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-tint text-[11px] font-extrabold text-accent-primary">
            CH
          </span>
          <div className="min-w-0 flex-1">
            <div className="h-2 w-24 rounded-full bg-border-primary" />
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-border-primary/50">
              <motion.div
                initial={{ width: 0 }} whileInView={{ width: '100%' }} viewport={{ once: true }}
                transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: EASE }}
                className={`h-full rounded-full bg-accent-primary/70 ${c.w}`}
              />
            </div>
          </div>
          <div className="shrink-0 text-right">
            <div className="text-sm font-extrabold tabular-nums text-text-primary">{c.subs}</div>
            <div className="text-[10px] font-bold text-[#0ca678]">▲ 구독자</div>
          </div>
        </div>
      ))}
      <p className="pt-1 text-center text-[11px] font-semibold text-text-muted">
        유니버랩이 직접 운영하는 채널
      </p>
    </div>
  </MockShell>
);

/** Step 2 — 영상별 목적이 정의된 기획안. */
const MockObjective = () => (
  <MockShell label="기획안 — 영상의 목적">
    <div className="mb-4 flex flex-wrap gap-2">
      {['구독 전환', '브랜딩', '상품 노출', '시청 지속'].map((t, i) => (
        <motion.span
          key={t}
          initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
          className={`rounded-full px-3 py-1 text-[11px] font-bold ${
            i === 0
              ? 'bg-accent-primary text-white'
              : 'bg-bg-soft text-text-secondary'
          }`}
        >
          {t}
        </motion.span>
      ))}
    </div>
    <div className="space-y-2.5">
      <div className="h-2 w-5/6 rounded-full bg-border-primary" />
      <div className="h-2 w-2/3 rounded-full bg-border-primary" />
      <div className="rounded-lg bg-accent-tint px-3 py-2.5">
        <div className="h-2 w-1/2 rounded-full bg-accent-primary/40" />
        <div className="mt-2 h-2 w-3/4 rounded-full bg-accent-primary/25" />
      </div>
      <div className="h-2 w-3/5 rounded-full bg-border-primary" />
    </div>
  </MockShell>
);

/** Step 3 — 편집 타임라인 (멀티트랙 + 플레이헤드). */
const MockTimeline = () => (
  <MockShell label="Edit Timeline">
    <div className="mb-4 flex aspect-[16/6] items-center justify-center rounded-lg bg-gradient-to-br from-[#0b1530] to-[#1b2f6b]">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur">
        <Play size={16} className="ml-0.5 fill-white text-white" />
      </span>
    </div>
    <div className="relative space-y-2">
      {[
        ['w-[30%]', 'w-[24%]', 'w-[34%]'],
        ['w-[46%]', 'w-[40%]'],
        ['w-[70%]', 'w-[18%]'],
      ].map((clips, row) => (
        <div key={row} className="flex gap-1.5">
          {clips.map((w, i) => (
            <div
              key={i}
              className={`h-5 rounded ${w} ${
                row === 0 ? 'bg-accent-primary/70' : row === 1 ? 'bg-accent-primary/30' : 'bg-border-primary'
              }`}
            />
          ))}
        </div>
      ))}
      {/* playhead */}
      <motion.div
        initial={{ left: '4%' }}
        whileInView={{ left: '62%' }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 2.4, ease: EASE, delay: 0.3 }}
        className="absolute -top-1 bottom-0 w-px bg-[#f04452]"
        style={{ left: '4%' }}
      >
        <span className="absolute -left-[3px] -top-1 h-2 w-[7px] rounded-sm bg-[#f04452]" />
      </motion.div>
    </div>
  </MockShell>
);

/** Step 4 — 업로드 이후: 시청 지속률 복기 리포트. */
const MockRetention = () => (
  <MockShell label="사후 관리 리포트">
    <div className="mb-3 flex items-center gap-2">
      <span className="rounded-md bg-bg-soft px-2 py-1 text-[10px] font-bold text-text-secondary">개선 전</span>
      <span className="rounded-md bg-accent-primary px-2 py-1 text-[10px] font-bold text-white">개선 후</span>
      <span className="ml-auto text-[10px] font-semibold text-text-muted">시청 지속률</span>
    </div>
    <svg viewBox="0 0 300 110" className="w-full" aria-hidden>
      <defs>
        <linearGradient id="ret-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* 개선 전 — 급락하는 회색 곡선 */}
      <path
        d="M0,30 C40,38 70,74 120,86 C180,98 240,100 300,102"
        fill="none" stroke="#c9cfd6" strokeWidth="2.5" strokeDasharray="5 4"
      />
      {/* 개선 후 — 완만하게 유지되는 브랜드 곡선 */}
      <motion.path
        d="M0,22 C50,26 90,38 150,46 C210,54 260,58 300,60"
        fill="none" stroke="var(--accent-primary)" strokeWidth="3" strokeLinecap="round"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
        transition={{ duration: 1.4, ease: EASE }}
      />
      <path d="M0,22 C50,26 90,38 150,46 C210,54 260,58 300,60 L300,110 L0,110 Z" fill="url(#ret-fill)" />
      <circle cx="150" cy="46" r="4" fill="var(--accent-primary)" />
    </svg>
    <div className="mt-2 h-2 w-1/2 rounded-full bg-border-primary" />
  </MockShell>
);

/** Step 5 — 월 제작 쿼터 보드. */
const MockQuota = () => {
  const filled = 17;
  return (
    <MockShell label="이번 달 제작 쿼터">
      <div className="grid grid-cols-10 gap-1.5">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.03 }}
            className={`aspect-square rounded-md ${
              i < filled ? 'bg-accent-primary' : 'border border-dashed border-[#c9cfd6]'
            }`}
          />
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <div>
          <div className="text-lg font-extrabold tabular-nums text-text-primary">17 / 20</div>
          <div className="text-[11px] text-text-muted">품질 유지를 위한 월 한정 수량</div>
        </div>
        <span className="rounded-full bg-[#fdecee] px-3 py-1.5 text-[11px] font-bold text-[#e5484d]">
          마감 임박
        </span>
      </div>
    </MockShell>
  );
};

const GROWTH_MOCKUPS = [MockChannels, MockObjective, MockTimeline, MockRetention, MockQuota];

// ── Growth steps (alternating image + text) ─────────────────────
const Growth = () => {
  const { growth } = useContent('home');
  return (
    <section className="section-y bg-bg-primary">
      <div className="wrap">
        <SectionHeader eyebrow={growth.eyebrow} headline={growth.headline} accent="성장" center />
        <div className="space-y-20 md:space-y-32">
          {growth.steps.map((item, i) => {
            const flip = i % 2 === 1;
            const StepMock = GROWTH_MOCKUPS[i % GROWTH_MOCKUPS.length];
            return (
              <div key={item.step} className="grid items-center gap-10 md:grid-cols-2 md:gap-20">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.9, ease: EASE }}
                  className={flip ? 'md:order-2' : ''}
                >
                  <span className="mb-5 flex items-center gap-3">
                    <span className="inline-flex h-8 items-center rounded-full bg-accent-primary px-3.5 text-[13px] font-bold text-white">
                      {item.step}
                    </span>
                    <span className="h-px w-12 bg-border-primary" aria-hidden />
                  </span>
                  <h3 className="mb-6 text-[clamp(22px,2.2vw,30px)] font-extrabold leading-snug tracking-[-0.035em] text-text-primary">
                    {item.title}
                  </h3>
                  <ul className="space-y-3">
                    {item.desc.map((line, j) => (
                      <li key={j} className="flex items-start gap-3 text-text-secondary">
                        <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-accent-primary" />
                        <span className="text-[15px] leading-relaxed md:text-base">{line.value}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 1, delay: 0.08, ease: EASE }}
                  className={`relative ${flip ? 'md:order-1' : ''}`}
                >
                  {/* tinted stage — each scene floats in its own lit well */}
                  <Well className="rounded-[28px] px-6 py-10 sm:px-10 md:px-12 md:py-14">
                    <div className="relative w-full max-w-[440px]">
                      <StepMock />
                    </div>
                  </Well>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ── Safety (2 안심제도) — lit panel, illustrated cards ───────────
const Safety = () => {
  const { safety } = useContent('home');
  const cards = [
    { title: safety.card1Title, body: safety.card1Body, icon: ShieldCheck, Viz: TransparencyViz },
    { title: safety.card2Title, body: safety.card2Body, icon: Clock, Viz: FocusViz },
  ];
  return (
    <section className="section-y bg-bg-secondary">
      <div className="wrap">
        <div
          className="rounded-[var(--radius-panel)] p-5 shadow-[0_0_0_1px_rgba(37,99,235,0.08),0_40px_80px_-48px_rgba(37,99,235,0.35)] sm:p-8 md:p-12"
          style={{ background: 'linear-gradient(160deg, #eef4ff 0%, #f6f8fc 45%, #f1eefe 100%)' }}
        >
          <div className="mb-10 grid gap-5 md:mb-12 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-12">
            <motion.h2
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="h-section text-text-primary"
            >
              <span className="text-accent-primary">2가지 안심제도</span>를 운영합니다
            </motion.h2>
            <motion.p
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="lead text-text-secondary"
            >
              {safety.subhead}
            </motion.p>
          </div>
          <motion.div
            variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5"
          >
            {cards.map((c, i) => (
              <motion.div key={i} variants={fadeInUp} className="card card-hover overflow-hidden">
                <Well className="h-[200px] md:h-[220px]">
                  <c.Viz />
                </Well>
                <div className="p-7 md:p-9">
                  <div className="mb-3 flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-tint text-accent-primary">
                      <c.icon size={18} strokeWidth={2.2} />
                    </span>
                    <h3 className="h-card text-text-primary">{c.title}</h3>
                  </div>
                  <p className="whitespace-pre-line text-[15.5px] leading-relaxed text-text-secondary">{c.body}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ── Process — seven step cards and a closing CTA card ───────────
const STEP_ICONS = [MessagesSquare, FileText, CalendarDays, Camera, Clapperboard, RefreshCw, Rocket];

const Process = () => {
  const { process } = useContent('home');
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
        <div className="mb-12 grid gap-5 md:mb-16 md:grid-cols-[1.2fr_1fr] md:items-end md:gap-12">
          <div>
            <motion.span
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="eyebrow mb-6"
            >
              {process.eyebrow}
            </motion.span>
            <motion.h2
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="h-section text-text-primary"
            >
              고객 만족도를 최우선합니다
            </motion.h2>
          </div>
          <motion.p
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="lead text-text-secondary"
          >
            상담부터 완성까지, 유니버랩 미디어의 체계적인 7단계 작업 프로세스.
          </motion.p>
        </div>

        <motion.ol
          variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
          className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 md:gap-4 lg:grid-cols-4"
        >
          {process.steps.map((item, i) => {
            const Icon = STEP_ICONS[i % STEP_ICONS.length];
            return (
              <motion.li
                key={item.step ?? i}
                variants={fadeInUp}
                className="card card-hover group relative overflow-hidden p-6 md:p-7"
              >
                <span
                  className="pointer-events-none absolute right-5 top-3 text-[56px] font-extrabold leading-none tracking-[-0.06em] text-[#eef2f8] transition-colors duration-500 group-hover:text-accent-tint"
                  aria-hidden
                >
                  {item.step ?? String(i + 1).padStart(2, '0')}
                </span>
                <span className="relative mb-8 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-primary text-white shadow-[0_10px_20px_-10px_rgba(37,99,235,0.8)]">
                  <Icon size={20} strokeWidth={2.1} />
                </span>
                <h3 className="relative text-[18px] font-bold tracking-[-0.03em] text-text-primary md:text-[19px]">{item.title}</h3>
                <p className="relative mt-2 text-[14.5px] leading-relaxed text-text-secondary">{item.desc}</p>
              </motion.li>
            );
          })}
          <motion.li variants={fadeInUp} className="sm:col-span-2 lg:col-span-1">
            <Link
              to="/contact"
              className="navy-panel group flex h-full min-h-[200px] flex-col justify-between rounded-[var(--radius-card)] p-6 md:p-7"
            >
              <span className="text-[13px] font-semibold text-white/60">첫 단계부터 함께합니다</span>
              <span className="flex items-end justify-between gap-3">
                <span className="text-[20px] font-extrabold tracking-[-0.03em] text-white">상담 신청하기</span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-accent-primary transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1">
                  <ArrowRight size={18} />
                </span>
              </span>
            </Link>
          </motion.li>
        </motion.ol>
      </div>
    </section>
  );
};

// ── Page ────────────────────────────────────────────────────────
const Home = () => {
  const { seo } = useContent('home');
  const [video, setVideo] = useState(null);

  return (
    <div className="bg-bg-primary">
      <SEO title={seo.title} description={seo.description} path="/" />
      <HeroSlider onPlay={setVideo} />
      <BrandIntro />
      <Cases onPlay={setVideo} />
      <Partners />
      <Testimonials />
      <Growth />
      <Safety />
      <Process />
      <ServiceCards withMore />
      <ColumnHighlights />
      {/* id: BrandIntro 의 "환불 기준 보기" 링크가 여기로 내려온다 */}
      <FaqSection id="faq" />
      <FinalCta />
      <VideoLightbox videoId={video} onClose={() => setVideo(null)} />
      <ScarcityBar />
    </div>
  );
};

export default Home;
