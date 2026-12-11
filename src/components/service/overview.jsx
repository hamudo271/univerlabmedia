import React from 'react';
import { motion } from 'framer-motion';
import { Target, Scissors, User, MapPin, Compass } from 'lucide-react';

/*
 * Service overview illustrations. Decorative only (aria-hidden); words inside
 * come from the page's own copy, plus the four letters PDCA spelled out.
 */

const EASE = [0.16, 1, 0.3, 1];
const lift = 'shadow-[0_18px_40px_-18px_rgba(10,21,48,0.45)]';

const STAGES = [
  { k: 'P', word: 'Plan' },
  { k: 'D', word: 'Do' },
  { k: 'C', word: 'Check' },
  { k: 'A', word: 'Act' },
];
// top, right, bottom, left — clockwise like the cycle itself
const SPOTS = [
  'left-1/2 top-0 -translate-x-1/2 -translate-y-1/2',
  'right-0 top-1/2 translate-x-1/2 -translate-y-1/2',
  'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2',
  'left-0 top-1/2 -translate-x-1/2 -translate-y-1/2',
];

/** Hero aside — the PDCA loop the headline names. */
export const PdcaViz = ({ label, centre }) => (
  <div aria-hidden className="relative mx-auto w-full max-w-[520px] lg:ml-auto">
    <div
      className="absolute -inset-8 -z-10 rounded-[56px] opacity-90 blur-3xl"
      style={{ background: 'radial-gradient(55% 55% at 55% 50%, rgba(59,124,245,0.24), rgba(110,77,246,0.12) 60%, transparent 80%)' }}
    />
    <div className="navy-panel rounded-[28px] p-5 sm:p-7">
      <div className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="ml-3 rounded-md bg-white/[0.07] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-accent-soft">
          {label}
        </span>
      </div>

      <div className="relative mx-auto my-10 aspect-square w-[66%] sm:my-12 sm:w-[60%]">
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <linearGradient id="pdca-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7fa8ff" />
              <stop offset="55%" stopColor="#3b7cf5" />
              <stop offset="100%" stopColor="#6e4df6" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="100" r="96" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
          <motion.circle
            cx="100" cy="100" r="96" fill="none" stroke="url(#pdca-ring)" strokeWidth="3" strokeLinecap="round"
            transform="rotate(-90 100 100)"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
            transition={{ duration: 1.8, ease: EASE, delay: 0.3 }}
          />
          <circle cx="100" cy="100" r="62" fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 6" />
        </svg>
        {/* orbiting marker */}
        <motion.div
          className="absolute inset-0"
          animate={{ rotate: 360 }}
          transition={{ duration: 14, ease: 'linear', repeat: Infinity }}
        >
          <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_0_6px_rgba(127,168,255,0.25)]" />
        </motion.div>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[12px] font-semibold text-white/55 sm:text-[13px]">{centre}</span>
          <span className="mt-1 text-[34px] font-extrabold leading-none tracking-[-0.05em] text-white sm:text-[42px]">PDCA</span>
        </div>

        {STAGES.map((s, i) => (
          <motion.div
            key={s.k}
            initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.5 + i * 0.18 }}
            className={`absolute ${SPOTS[i]}`}
          >
            <span className="flex flex-col items-center rounded-2xl bg-white px-3.5 py-2.5 shadow-[0_14px_30px_-12px_rgba(0,0,0,0.55)] sm:px-4">
              <span className="text-[20px] font-extrabold leading-none tracking-[-0.04em] text-accent-primary sm:text-[22px]">{s.k}</span>
              <span className="mt-1 text-[10.5px] font-bold text-text-muted sm:text-[11px]">{s.word}</span>
            </span>
          </motion.div>
        ))}
      </div>
    </div>
    <motion.div
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE, delay: 1.1 }}
      className={`absolute -bottom-6 -left-3 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 sm:-left-8 ${lift}`}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-tint text-accent-primary">
        <Target size={16} />
      </span>
      <span className="whitespace-nowrap text-[13px] font-bold text-text-primary">성과에만 집중</span>
    </motion.div>
  </div>
);

const card = 'rounded-xl bg-white shadow-[0_14px_30px_-14px_rgba(10,21,48,0.35)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1';
const red = 'text-[#e5484d]';

/** 콘텐츠가 재미없습니다 — dwell time sliding away. */
const DwellViz = () => (
  <div className={`w-[78%] p-3.5 ${card}`}>
    <div className="mb-2 flex items-center justify-between">
      <span className="text-[10px] font-bold text-text-secondary">체류 시간</span>
      <span className={`rounded-md bg-[#fdecee] px-1.5 py-0.5 text-[9px] font-extrabold ${red}`}>▼</span>
    </div>
    <svg viewBox="0 0 160 54" className="h-14 w-full">
      <defs>
        <linearGradient id="dwell-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e5484d" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#e5484d" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M2 6 C30 8 38 22 60 30 S110 46 158 50 L158 54 L2 54 Z" fill="url(#dwell-fill)" />
      <path d="M2 6 C30 8 38 22 60 30 S110 46 158 50" fill="none" stroke="#e5484d" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="158" cy="50" r="3.4" fill="#e5484d" />
    </svg>
  </div>
);

/** 기획에 대해 1도 모르는 편집자 — an editor alone, planning crossed out. */
const EditorViz = () => (
  <div className={`flex w-[78%] items-center gap-3 p-3.5 ${card}`}>
    <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eef2f8] text-text-muted">
      <User size={20} />
      <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent-primary text-white">
        <Scissors size={11} />
      </span>
    </span>
    <span className="flex flex-1 flex-col gap-1.5">
      <span className="text-[10.5px] font-bold text-text-secondary">편집자 1명</span>
      <span className={`self-start rounded-md bg-[#fdecee] px-2 py-0.5 text-[10.5px] font-extrabold line-through decoration-2 ${red}`}>기획</span>
    </span>
  </div>
);

/** 채널 방향성 부재 — a wandering route with no destination set. */
const RouteViz = () => (
  <div className={`relative w-[78%] p-3 ${card}`}>
    <svg viewBox="0 0 160 60" className="h-16 w-full">
      <path d="M8 50 C30 50 30 14 56 18 S70 52 96 42 S112 8 132 22" fill="none" stroke="#c5cfdd" strokeWidth="2.2" strokeDasharray="4 5" strokeLinecap="round" />
      <circle cx="8" cy="50" r="4" fill="#3b7cf5" />
    </svg>
    <span className="absolute right-3 top-2 flex items-center gap-1 rounded-md bg-[#fdecee] px-1.5 py-0.5 text-[9.5px] font-extrabold text-[#e5484d]">
      <MapPin size={10} /> 목적지 ?
    </span>
    <span className="absolute bottom-2.5 right-3 text-text-muted"><Compass size={14} /></span>
  </div>
);

/** 브랜드의 특징을 살리지 못하는 영상 — views up, revenue flat. */
const RevenueViz = () => (
  <div className={`flex w-[78%] items-end justify-around gap-4 px-4 pb-3 pt-4 ${card}`}>
    {[
      { label: '조회수', h: 'h-14', tone: 'bg-accent-primary/80', mark: '▲', markTone: 'text-[#0ca678]' },
      { label: '구독자', h: 'h-11', tone: 'bg-accent-primary/45', mark: '▲', markTone: 'text-[#0ca678]' },
      { label: '매출', h: 'h-2', tone: 'bg-[#e5484d]/70', mark: '—', markTone: red },
    ].map((b) => (
      <span key={b.label} className="flex flex-1 flex-col items-center gap-1">
        <span className={`text-[9px] font-extrabold ${b.markTone}`}>{b.mark}</span>
        <span className={`w-full max-w-[34px] rounded-t-[5px] ${b.h} ${b.tone}`} />
        <span className="text-[9.5px] font-bold text-text-secondary">{b.label}</span>
      </span>
    ))}
  </div>
);

const FAILURE = [DwellViz, EditorViz, RouteViz, RevenueViz];
export const FailureViz = ({ index }) => {
  const Viz = FAILURE[index % FAILURE.length];
  return <Viz />;
};
