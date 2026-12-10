import React from 'react';
import { Check, Play, MessageCircle } from 'lucide-react';

/*
 * Small product-style illustrations that sit in the tinted "well" at the top
 * of a card. Pure decoration — every one is aria-hidden; the card's own
 * heading and copy carry the meaning.
 */

/** The tinted well every illustration sits in. */
export const Well = ({ children, className = '' }) => (
  <div
    aria-hidden
    className={`relative flex items-center justify-center overflow-hidden ${className}`}
    style={{
      background:
        'radial-gradient(80% 90% at 15% 0%, rgba(59,124,245,0.16), transparent 70%), radial-gradient(70% 80% at 100% 100%, rgba(110,77,246,0.12), transparent 70%), #f3f6fd',
    }}
  >
    {children}
  </div>
);

const Bar = ({ w, tone = 'bg-[#dfe5ee]' }) => <span className={`block h-1.5 rounded-full ${tone}`} style={{ width: w }} />;

/** 채널 운영 — subscriber growth bars on a mini dashboard card. */
const ChannelViz = () => (
  <div className="w-[78%] rounded-xl bg-white p-3.5 shadow-[0_14px_30px_-14px_rgba(10,21,48,0.35)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1">
    <div className="mb-3 flex items-center justify-between">
      <Bar w="38%" />
      <span className="rounded-md bg-[#e7f8f0] px-1.5 py-0.5 text-[9px] font-extrabold text-[#0ca678]">▲ 구독자</span>
    </div>
    <div className="flex h-14 items-end gap-1.5">
      {[28, 36, 32, 48, 56, 70, 100].map((h, i) => (
        <span
          key={i}
          className={`flex-1 rounded-t-[4px] ${i === 6 ? 'bg-accent-primary' : 'bg-accent-primary/25'}`}
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  </div>
);

/** 숏폼 — a vertical phone frame with a playing clip. */
const ShortsViz = () => (
  <div className="flex items-end gap-3 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1">
    <div className="h-[86px] w-[48px] rounded-[10px] bg-white/70 shadow-[0_10px_24px_-14px_rgba(10,21,48,0.35)]" />
    <div className="relative flex h-[118px] w-[66px] items-center justify-center overflow-hidden rounded-[14px] bg-gradient-to-b from-[#1b2f6b] to-[#0b1530] shadow-[0_16px_32px_-14px_rgba(10,21,48,0.55)] ring-[3px] ring-white">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
        <Play size={12} className="ml-0.5 fill-white text-white" />
      </span>
      <span className="absolute inset-x-2 bottom-2 space-y-1">
        <span className="block h-1 w-4/5 rounded-full bg-white/60" />
        <span className="block h-1 w-1/2 rounded-full bg-white/35" />
      </span>
    </div>
    <div className="h-[86px] w-[48px] rounded-[10px] bg-white/70 shadow-[0_10px_24px_-14px_rgba(10,21,48,0.35)]" />
  </div>
);

/** 영상 편집 — multitrack timeline with a playhead. */
const EditViz = () => (
  <div className="w-[80%] rounded-xl bg-white p-3.5 shadow-[0_14px_30px_-14px_rgba(10,21,48,0.35)] transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1">
    <div className="relative space-y-1.5">
      {[
        ['28%', '22%', '36%'],
        ['44%', '40%'],
        ['66%', '20%'],
      ].map((clips, row) => (
        <div key={row} className="flex gap-1">
          {clips.map((w, i) => (
            <span
              key={i}
              className={`block h-3.5 rounded-[4px] ${row === 0 ? 'bg-accent-primary/75' : row === 1 ? 'bg-accent-primary/30' : 'bg-[#dfe5ee]'}`}
              style={{ width: w }}
            />
          ))}
        </div>
      ))}
      <span className="absolute -top-1.5 bottom-0 left-[58%] w-px bg-[#f04452]">
        <span className="absolute -left-[3px] -top-0.5 h-1.5 w-[7px] rounded-sm bg-[#f04452]" />
      </span>
    </div>
  </div>
);

/** 올인원 — the production stages as checked chips. */
const AllInOneViz = () => (
  <div className="flex max-w-[86%] flex-wrap justify-center gap-1.5 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1">
    {['기획', '촬영', '편집', '디자인', '업로드'].map((t, i) => (
      <span
        key={t}
        className={`inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11px] font-bold ${
          i < 4 ? 'bg-accent-primary text-white shadow-[0_8px_16px_-8px_rgba(37,99,235,0.7)]' : 'bg-white text-text-muted ring-1 ring-[#dfe5ee]'
        }`}
      >
        {i < 4 && <Check size={11} strokeWidth={3} />}
        {t}
      </span>
    ))}
  </div>
);

const SERVICE_VIZ = [ChannelViz, ShortsViz, EditViz, AllInOneViz];

export const ServiceViz = ({ index }) => {
  const V = SERVICE_VIZ[index % SERVICE_VIZ.length];
  return <V />;
};

/** 투명 프로세스 보증제 — stage tracker + a 1:1 feedback bubble. */
export const TransparencyViz = () => (
  <div className="relative w-[82%] max-w-[340px]">
    <div className="rounded-2xl bg-white p-4 shadow-[0_18px_36px_-18px_rgba(10,21,48,0.35)]">
      <div className="mb-3 flex items-center justify-between">
        <Bar w="34%" tone="bg-[#cfd7e3]" />
        <span className="text-[10px] font-bold text-accent-primary">진행 중</span>
      </div>
      <div className="flex items-center">
        {['기획안', '촬영', '편집', '피드백'].map((t, i) => (
          <React.Fragment key={t}>
            <div className="flex flex-col items-center gap-1.5">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full ${
                  i < 3 ? 'bg-accent-primary text-white' : 'bg-white text-accent-primary ring-2 ring-accent-primary'
                }`}
              >
                {i < 3 ? <Check size={13} strokeWidth={3} /> : <span className="h-2 w-2 rounded-full bg-accent-primary" />}
              </span>
              <span className={`text-[10px] font-bold ${i < 3 ? 'text-text-secondary' : 'text-accent-primary'}`}>{t}</span>
            </div>
            {i < 3 && <span className="mx-1 mb-5 h-[2px] flex-1 rounded-full bg-accent-primary/70" />}
          </React.Fragment>
        ))}
      </div>
    </div>
    <div className="absolute -bottom-4 -right-3 flex items-center gap-1.5 rounded-xl bg-[#0b1530] px-3 py-2 text-[11px] font-bold text-white shadow-[0_12px_24px_-10px_rgba(10,21,48,0.6)]">
      <MessageCircle size={13} className="text-accent-soft" /> 1 : 1 피드백
    </div>
  </div>
);

/** 시안 확정 후 집중제 — a schedule bar with the locked "집중 구간". */
export const FocusViz = () => (
  <div className="relative w-[82%] max-w-[340px]">
    <div className="rounded-2xl bg-white p-4 shadow-[0_18px_36px_-18px_rgba(10,21,48,0.35)]">
      <div className="mb-4 flex items-center gap-2">
        <span className="inline-flex h-6 items-center gap-1 rounded-full bg-[#e7f8f0] px-2 text-[10px] font-extrabold text-[#0ca678]">
          <Check size={11} strokeWidth={3} /> 시안 확정
        </span>
        <Bar w="30%" tone="bg-[#dfe5ee]" />
      </div>
      <div className="relative h-9 rounded-lg bg-[#f2f4f6]">
        <span className="absolute inset-y-0 left-0 w-[30%] rounded-l-lg bg-[#dfe5ee]" />
        <span className="absolute inset-y-0 left-[30%] flex w-[56%] items-center justify-center rounded-md bg-accent-primary text-[10.5px] font-extrabold text-white shadow-[0_8px_18px_-8px_rgba(37,99,235,0.8)]">
          집중 구간
        </span>
      </div>
      <div className="mt-2 flex justify-between text-[9.5px] font-semibold text-text-muted">
        <span>시안</span>
        <span>제작</span>
        <span>완성</span>
      </div>
    </div>
  </div>
);
