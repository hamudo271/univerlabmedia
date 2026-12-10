import React from 'react';
import { motion } from 'framer-motion';
import { Search, Clapperboard, Settings2, Eye, Check, X, TrendingUp, Palette, Filter, BarChart3, FileText } from 'lucide-react';

/*
 * Company-page illustrations. Decorative only (aria-hidden): every word in
 * them is lifted from the page's own copy, so nothing here adds a claim.
 */

const EASE = [0.16, 1, 0.3, 1];
const lift = 'shadow-[0_18px_36px_-18px_rgba(10,21,48,0.35)]';
const Bar = ({ w, tone = 'bg-[#dfe5ee]' }) => <span className={`block h-1.5 rounded-full ${tone}`} style={{ width: w }} />;

/** Hero — the three things the company covers, as one connected workflow. */
export const ScopeViz = ({ stat }) => {
  const rows = [
    { icon: Search, label: '분석', w: '72%' },
    { icon: Clapperboard, label: '콘텐츠 제작', w: '88%' },
    { icon: Settings2, label: '관리', w: '64%' },
  ];
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[520px] lg:ml-auto">
      <div
        className="absolute -inset-8 -z-10 rounded-[56px] opacity-90 blur-3xl"
        style={{ background: 'radial-gradient(55% 55% at 55% 50%, rgba(59,124,245,0.22), rgba(110,77,246,0.12) 60%, transparent 80%)' }}
      />
      <div className="navy-panel rounded-[28px] p-6 sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <span className="text-[12px] font-bold tracking-[0.08em] text-accent-soft">UNIVERLAB MEDIA</span>
          <span className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </span>
        </div>
        <div className="relative space-y-3">
          <span className="absolute bottom-7 left-[27px] top-7 w-px bg-gradient-to-b from-accent-soft/70 via-accent-soft/40 to-accent-soft/10" />
          {rows.map((r, i) => (
            <motion.div
              key={r.label}
              initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.3 + i * 0.12 }}
              className="glass-tile relative flex items-center gap-4 rounded-2xl px-4 py-4"
            >
              <span className="relative flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-xl bg-accent-primary text-white shadow-[0_8px_20px_-8px_rgba(59,124,245,0.9)]">
                <r.icon size={18} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-bold text-white">{r.label}</span>
                <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.span
                    className="block h-full rounded-full bg-gradient-to-r from-accent-soft to-accent-primary"
                    initial={{ width: 0 }} animate={{ width: r.w }}
                    transition={{ duration: 1.2, ease: EASE, delay: 0.5 + i * 0.12 }}
                  />
                </span>
              </span>
              <Check size={16} className="shrink-0 text-accent-soft" />
            </motion.div>
          ))}
        </div>
      </div>
      {/* the lens everything goes through */}
      <motion.div
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.8 }}
        className={`absolute -bottom-5 -left-3 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 sm:-left-8 ${lift}`}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-tint text-accent-primary">
          <Eye size={16} />
        </span>
        <span className="text-[13px] font-bold text-text-primary">소비자의 시선</span>
      </motion.div>
      {stat && (
        <motion.div
          initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.9 }}
          className={`absolute -right-2 -top-6 rounded-2xl bg-white px-4 py-3 sm:-right-6 ${lift}`}
        >
          <span className="block text-[22px] font-extrabold leading-none tracking-[-0.04em] text-accent-primary tabular-nums">{stat.value}</span>
          <span className="mt-1 block text-[11.5px] font-semibold text-text-muted">{stat.label}</span>
        </motion.div>
      )}
    </div>
  );
};

/** 01 Authenticity — the packaging struck out, the essence kept. */
export const EssenceViz = () => (
  <div className="flex w-[84%] max-w-[360px] flex-col items-center gap-3">
    <div className="flex gap-2">
      {['과장', '포장'].map((t) => (
        <span key={t} className="inline-flex h-8 items-center gap-1.5 rounded-full bg-white/70 px-3 text-[12px] font-bold text-text-muted line-through decoration-[#e5484d] decoration-2 ring-1 ring-[#dfe5ee]">
          <X size={12} strokeWidth={3} className="text-[#e5484d]" /> {t}
        </span>
      ))}
    </div>
    <div className={`flex w-full items-center gap-3 rounded-2xl bg-white p-4 ${lift}`}>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-primary text-white">
        <Check size={18} strokeWidth={3} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[14px] font-extrabold text-text-primary">본질과 기본</span>
        <span className="mt-2 block space-y-1.5">
          <Bar w="86%" />
          <Bar w="58%" />
        </span>
      </span>
    </div>
  </div>
);

/** 02 We are Young — reading the money flow and people's psychology. */
export const TrendViz = () => (
  <div className={`w-[84%] max-w-[360px] rounded-2xl bg-white p-4 ${lift}`}>
    <div className="mb-2 flex items-center justify-between">
      <span className="flex items-center gap-3 text-[10.5px] font-bold">
        <span className="flex items-center gap-1 text-accent-primary">
          <span className="h-2 w-2 rounded-full bg-accent-primary" /> 돈의 흐름
        </span>
        <span className="flex items-center gap-1 text-[#6e4df6]">
          <span className="h-2 w-2 rounded-full bg-[#6e4df6]" /> 사람들의 심리
        </span>
      </span>
      <TrendingUp size={15} className="text-[#0ca678]" />
    </div>
    <svg viewBox="0 0 300 96" className="w-full">
      <path d="M0,80 C40,74 70,60 110,58 C160,55 190,34 230,28 C260,24 280,14 300,8" fill="none" stroke="var(--accent-primary)" strokeWidth="3" strokeLinecap="round" />
      <path d="M0,88 C50,84 80,76 120,66 C170,54 200,52 240,40 C265,33 285,28 300,22" fill="none" stroke="#6e4df6" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 5" />
      <circle cx="230" cy="28" r="5" fill="var(--accent-primary)" stroke="#fff" strokeWidth="2.5" />
    </svg>
  </div>
);

/** Teamwork — one founder node that grew into a team. */
export const TeamGrowthViz = ({ roles }) => {
  const nodes = [
    { x: 86, y: 14 },
    { x: 94, y: 40 },
    { x: 90, y: 66 },
    { x: 76, y: 90 },
  ];
  return (
    <div aria-hidden className="relative mx-auto aspect-[5/4] w-full max-w-[440px]">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {nodes.map((n, i) => (
          <motion.line
            key={i} x1="18" y1="50" x2={n.x} y2={n.y}
            stroke="rgba(127,168,255,0.55)" strokeWidth="0.5" strokeDasharray="1.6 1.4"
            initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE, delay: 0.2 + i * 0.12 }}
          />
        ))}
      </svg>
      {/* origin */}
      <div className="absolute left-[18%] top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-primary text-[15px] font-extrabold text-white shadow-[0_0_0_10px_rgba(59,124,245,0.15),0_0_40px_rgba(59,124,245,0.6)]">
          1인
        </span>
      </div>
      {roles.slice(0, 4).map((r, i) => (
        <div
          key={r}
          className="absolute"
          style={{ left: `${nodes[i].x}%`, top: `${nodes[i].y}%`, transform: 'translate(calc(-100% + 15px), -50%)' }}
        >
          {/* dot on the right sits on the line's end; the label reads leftward */}
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.6 + i * 0.12 }}
            className="glass-tile flex origin-right flex-row-reverse items-center gap-2 whitespace-nowrap rounded-full py-1.5 pl-3.5 pr-1.5 text-[12.5px] font-bold text-white"
          >
            <span className="h-6 w-6 rounded-full bg-gradient-to-br from-accent-soft to-accent-primary" />
            {r}
          </motion.span>
        </div>
      ))}
    </div>
  );
};

/* ── Team-role tools ─────────────────────────────────────────── */

/** 기획자 — a plan document with the chosen angle highlighted. */
const PlanTool = () => (
  <div className={`w-[78%] rounded-xl bg-white p-3.5 ${lift}`}>
    <div className="mb-2.5 flex items-center gap-2">
      <FileText size={14} className="text-accent-primary" />
      <Bar w="40%" tone="bg-[#cfd7e3]" />
    </div>
    <div className="space-y-1.5">
      <Bar w="90%" />
      <div className="rounded-md bg-accent-tint px-2 py-1.5">
        <Bar w="70%" tone="bg-accent-primary/50" />
      </div>
      <Bar w="64%" />
    </div>
  </div>
);

/** 디자이너 — palette swatches beside a thumbnail. */
const DesignTool = () => (
  <div className={`flex w-[78%] items-center gap-3 rounded-xl bg-white p-3.5 ${lift}`}>
    <div className="grid shrink-0 grid-cols-2 gap-1.5">
      {['#2563eb', '#7fa8ff', '#0b1530', '#ffb020'].map((c) => (
        <span key={c} className="h-5 w-5 rounded-md" style={{ background: c }} />
      ))}
    </div>
    <div className="relative flex aspect-video flex-1 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-[#1b2f6b] to-[#0b1530]">
      <Palette size={16} className="text-white/70" />
    </div>
  </div>
);

/** 마케터 — a narrowing funnel. */
const FunnelTool = () => (
  <div className="flex w-[70%] flex-col items-center gap-1.5">
    {['100%', '76%', '52%', '30%'].map((w, i) => (
      <span
        key={w}
        className={`block h-5 rounded-md ${i === 3 ? 'bg-accent-primary shadow-[0_8px_16px_-8px_rgba(37,99,235,0.8)]' : 'bg-accent-primary/25'}`}
        style={{ width: w }}
      />
    ))}
    <Filter size={14} className="mt-1 text-accent-primary" />
  </div>
);

/** 분석가 — a compact metrics chart. */
const MetricsTool = () => (
  <div className={`w-[78%] rounded-xl bg-white p-3.5 ${lift}`}>
    <div className="mb-2 flex items-center justify-between">
      <Bar w="36%" tone="bg-[#cfd7e3]" />
      <BarChart3 size={14} className="text-accent-primary" />
    </div>
    <div className="flex h-12 items-end gap-1.5">
      {[40, 62, 48, 74, 58, 90].map((h, i) => (
        <span key={i} className={`flex-1 rounded-t-[3px] ${i === 5 ? 'bg-accent-primary' : 'bg-accent-primary/25'}`} style={{ height: `${h}%` }} />
      ))}
    </div>
  </div>
);

const TEAM_TOOLS = [PlanTool, DesignTool, FunnelTool, MetricsTool];
export const TeamTool = ({ index }) => {
  const T = TEAM_TOOLS[index % TEAM_TOOLS.length];
  return <T />;
};
