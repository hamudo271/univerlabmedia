import React from 'react';
import { motion } from 'framer-motion';
import { Play, TrendingUp, Heart, Eye, Type, Music, Camera, FileText, Scissors, Compass, BarChart3, Check, ShoppingBag } from 'lucide-react';

/*
 * Service-detail hero illustrations, one per service. Decorative only
 * (aria-hidden); every word inside is lifted from that service's own copy.
 */

const EASE = [0.16, 1, 0.3, 1];
const lift = 'shadow-[0_18px_40px_-18px_rgba(10,21,48,0.45)]';
const Bar = ({ w, tone = 'bg-white/15', h = 'h-1.5' }) => <span className={`block rounded-full ${h} ${tone}`} style={{ width: w }} />;

/** Floating white chip pinned to the stage edge. */
const Chip = ({ icon: Icon, children, className = '', delay = 0.8 }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, ease: EASE, delay }}
    className={`absolute flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 ${lift} ${className}`}
  >
    {Icon && (
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-tint text-accent-primary">
        <Icon size={16} />
      </span>
    )}
    <span className="whitespace-nowrap text-[13px] font-bold text-text-primary">{children}</span>
  </motion.div>
);

/** Navy stage shared by all four scenes. */
const Stage = ({ children, label }) => (
  <div className="navy-panel relative rounded-[28px] p-5 sm:p-7">
    <div className="mb-5 flex items-center gap-1.5">
      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
      <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
      {label && (
        <span className="ml-3 rounded-md bg-white/[0.07] px-2.5 py-1 text-[10.5px] font-bold tracking-[0.06em] text-accent-soft">{label}</span>
      )}
    </div>
    {children}
  </div>
);

/* ── service-1 · 채널 운영 ─────────────────────────────────────── */
const ChannelScene = () => (
  <>
    <Stage label="CHANNEL STUDIO">
      <div className="mb-4 flex items-center gap-3">
        <span className="h-11 w-11 shrink-0 rounded-full bg-gradient-to-br from-accent-soft to-accent-primary" />
        <span className="flex-1 space-y-2">
          <Bar w="46%" tone="bg-white/40" h="h-2" />
          <Bar w="28%" />
        </span>
        <span className="rounded-md bg-[#f04452] px-2.5 py-1 text-[10px] font-extrabold text-white">구독</span>
      </div>
      <div className="glass-tile rounded-2xl p-4">
        <div className="mb-2 flex items-center justify-between">
          <Bar w="30%" tone="bg-white/30" />
          <span className="flex items-center gap-1 text-[10px] font-extrabold text-[#4fd1a5]">
            <TrendingUp size={12} /> 구독자
          </span>
        </div>
        <svg viewBox="0 0 300 80" className="w-full">
          <defs>
            <linearGradient id="sd-ch" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7fa8ff" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#7fa8ff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0,70 C40,66 70,60 110,52 C150,44 180,40 210,28 C240,18 270,12 300,6 L300,80 L0,80 Z" fill="url(#sd-ch)" />
          <motion.path
            d="M0,70 C40,66 70,60 110,52 C150,44 180,40 210,28 C240,18 270,12 300,6"
            fill="none" stroke="#7fa8ff" strokeWidth="3" strokeLinecap="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, ease: EASE, delay: 0.3 }}
          />
        </svg>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="overflow-hidden rounded-xl bg-white/[0.05] ring-1 ring-white/10">
            <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-[#1f3a86] to-[#0f1a3f]">
              <Play size={14} className="fill-white/80 text-white/80" />
            </div>
            <div className="space-y-1.5 p-2">
              <Bar w="80%" tone="bg-white/25" />
              <Bar w="50%" />
            </div>
          </div>
        ))}
      </div>
    </Stage>
    <Chip icon={Check} className="-bottom-5 -left-3 sm:-left-8">유튜브 채널 성공</Chip>
  </>
);

/* ── service-2 · 숏폼 ─────────────────────────────────────────── */
const Phone = ({ big, className = '' }) => (
  <div
    className={`relative flex shrink-0 flex-col justify-end overflow-hidden rounded-[18px] bg-gradient-to-b from-[#26428f] via-[#132459] to-[#0a1230] ring-[3px] ring-white/15 ${
      big ? 'h-[200px] w-[112px] sm:h-[290px] sm:w-[162px]' : 'h-[150px] w-[84px] sm:h-[232px] sm:w-[128px]'
    } ${className}`}
  >
    <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 backdrop-blur">
      <Play size={16} className="ml-0.5 fill-white text-white" />
    </span>
    <span className="absolute right-2.5 top-1/2 flex flex-col items-center gap-3 text-white/85">
      <Heart size={14} className={big ? 'fill-[#f04452] text-[#f04452]' : ''} />
      <Eye size={14} />
    </span>
    <span className="space-y-1.5 p-3">
      <Bar w="70%" tone="bg-white/60" />
      <Bar w="45%" tone="bg-white/30" />
    </span>
  </div>
);

const ShortsScene = () => (
  <>
    <Stage label="SHORT FORM">
      <div className="flex items-end justify-center gap-2 pb-2 sm:gap-4">
        <Phone className="-rotate-6 opacity-80" />
        <motion.div initial={{ y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}>
          <Phone big />
        </motion.div>
        <Phone className="rotate-6 opacity-80" />
      </div>
      <div className="mt-5 flex flex-wrap justify-center gap-1.5">
        {['인스타그램', '유튜브', '틱톡', '네이버'].map((t) => (
          <span key={t} className="rounded-full bg-white/[0.08] px-3 py-1 text-[11px] font-bold text-white/80 ring-1 ring-white/10">{t}</span>
        ))}
      </div>
    </Stage>
    <Chip icon={ShoppingBag} className="-bottom-5 -left-3 sm:-left-8">구매전환</Chip>
  </>
);

/* ── service-3 · 전문 편집 ─────────────────────────────────────── */
const EditScene = () => (
  <>
    <Stage label="EDIT">
      <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#22408f] via-[#142a63] to-[#0a1230]">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur">
          <Play size={18} className="ml-0.5 fill-white text-white" />
        </span>
        {/* 자막 디자인 */}
        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-md bg-[#ffd84d] px-3 py-1 text-[12px] font-extrabold text-[#111]">
          딱 요즘 스타일
        </span>
      </div>
      <div className="relative mt-4 space-y-1.5">
        {[
          { icon: Scissors, clips: ['30%', '22%', '34%'], tone: 'bg-accent-soft/80' },
          { icon: Type, clips: ['18%', '26%', '20%'], tone: 'bg-[#ffd84d]/80' },
          { icon: Music, clips: ['82%'], tone: 'bg-[#6e4df6]/70' },
        ].map((row, r) => (
          <div key={r} className="flex items-center gap-2">
            <row.icon size={12} className="shrink-0 text-white/50" />
            <div className="flex flex-1 gap-1">
              {row.clips.map((w, i) => (
                <span key={i} className={`block h-4 rounded ${row.tone}`} style={{ width: w }} />
              ))}
            </div>
          </div>
        ))}
        <motion.span
          className="absolute -top-1 bottom-0 w-px bg-[#f04452]"
          initial={{ left: '12%' }} animate={{ left: '64%' }} transition={{ duration: 2.4, ease: EASE, delay: 0.4 }}
        >
          <span className="absolute -left-[3px] -top-1 h-2 w-[7px] rounded-sm bg-[#f04452]" />
        </motion.span>
      </div>
    </Stage>
    <Chip icon={Type} className="-bottom-5 -left-3 sm:-left-8">자막 디자인</Chip>
  </>
);

/* ── service-4 · 올인원 ───────────────────────────────────────── */
const AllInOneScene = () => {
  const steps = [
    { icon: FileText, label: '기획' },
    { icon: Camera, label: '촬영' },
    { icon: Scissors, label: '편집' },
    { icon: Type, label: '자막' },
    { icon: Music, label: '음악' },
    { icon: Compass, label: '콘텐츠 전략' },
  ];
  return (
    <>
      <Stage label="PRODUCTION">
        <div className="grid grid-cols-3 gap-2.5">
          {steps.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.25 + i * 0.08 }}
              className="glass-tile flex flex-col items-center gap-2 rounded-2xl px-2 py-4"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-primary text-white shadow-[0_8px_20px_-8px_rgba(59,124,245,0.9)]">
                <s.icon size={18} />
              </span>
              <span className="text-[12px] font-bold text-white">{s.label}</span>
            </motion.div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white/[0.06] p-3.5 ring-1 ring-white/10">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-accent-primary">
            <BarChart3 size={18} />
          </span>
          <div className="flex h-10 flex-1 items-end gap-1">
            {[30, 46, 40, 58, 52, 72, 66, 90].map((h, i) => (
              <span key={i} className={`flex-1 rounded-t-[3px] ${i === 7 ? 'bg-accent-soft' : 'bg-accent-soft/30'}`} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </Stage>
      <Chip icon={BarChart3} className="-bottom-5 -left-3 sm:-left-8">수치 분석까지</Chip>
    </>
  );
};

const SCENES = { 'service-1': ChannelScene, 'service-2': ShortsScene, 'service-3': EditScene, 'service-4': AllInOneScene };
const ORDER = [ChannelScene, ShortsScene, EditScene, AllInOneScene];

export const ServiceHeroViz = ({ id, index = 0 }) => {
  const Scene = SCENES[id] || ORDER[index % ORDER.length];
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[540px] lg:ml-auto">
      <div
        className="absolute -inset-8 -z-10 rounded-[56px] opacity-90 blur-3xl"
        style={{ background: 'radial-gradient(55% 55% at 55% 50%, rgba(59,124,245,0.24), rgba(110,77,246,0.12) 60%, transparent 80%)' }}
      />
      <Scene />
    </div>
  );
};
