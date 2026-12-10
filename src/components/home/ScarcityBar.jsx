import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { X, ArrowRight } from 'lucide-react';
import { useContent } from '../../context/ContentContext.jsx';

/**
 * Tasteful conversion bar pinned to the bottom of the viewport.
 * Shows a soft live-viewer count + monthly remaining-slots, dismissible.
 */
const DISMISS_KEY = 'scarcity-bar-dismissed';

const ScarcityBar = () => {
  const { scarcity } = useContent('home');
  const [visible, setVisible] = useState(false);
  const [nearBottom, setNearBottom] = useState(false);
  const [viewers, setViewers] = useState(scarcity?.baseViewers ?? 11);

  // Reveal after a short delay (less intrusive than instant); stay hidden for
  // the rest of the session once the visitor closes it.
  useEffect(() => {
    if (sessionStorage.getItem(DISMISS_KEY)) return;
    const t = setTimeout(() => setVisible(true), 1200);
    return () => clearTimeout(t);
  }, []);

  // Step aside near the bottom of the page so the final CTA and footer are
  // never covered by the pinned bar.
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      setNearBottom(el.scrollHeight - (window.scrollY + window.innerHeight) < 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const dismiss = () => {
    setVisible(false);
    sessionStorage.setItem(DISMISS_KEY, '1');
  };

  // Gently fluctuate the viewer count for a "live" feel
  useEffect(() => {
    const base = scarcity?.baseViewers ?? 11;
    const id = setInterval(() => {
      setViewers(base + Math.floor(Math.sin(Date.now() / 4000) * 3 + 3));
    }, 4000);
    return () => clearInterval(id);
  }, [scarcity]);

  if (!scarcity) return null;

  return (
    <AnimatePresence>
      {visible && !nearBottom && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 left-4 right-[84px] z-30 sm:left-1/2 sm:right-auto sm:w-[min(calc(100%-200px),760px)] sm:-translate-x-1/2"
        >
          <div className="flex min-h-[58px] items-center gap-3 rounded-[20px] bg-[rgba(14,20,40,0.78)] px-4 py-2.5 text-white shadow-[0_18px_48px_rgba(0,12,40,0.35),inset_0_0_0_1px_rgba(255,255,255,0.12)] backdrop-blur-[16px] backdrop-saturate-150 sm:gap-5 sm:pl-6 sm:pr-3">
            {/* Live viewers */}
            <div className="hidden items-center gap-2 sm:flex">
              <span className="relative flex h-2.5 w-2.5">
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#34d399] shadow-[0_0_0_4px_rgba(52,211,153,0.18)]" />
              </span>
              <p className="text-[13px] text-white/70">
                {scarcity.viewingPrefix}{' '}
                <span className="font-bold text-white tabular-nums">{viewers}</span>
                {scarcity.viewingSuffix}
              </p>
            </div>

            <div className="hidden h-6 w-px bg-white/15 sm:block" />

            {/* Remaining slots */}
            <div className="flex items-center gap-2">
              <p className="text-[13px] text-white/75 sm:text-sm">
                {scarcity.remainingLabel}
              </p>
              <span className="rounded-lg bg-white/10 px-2.5 py-1 text-sm font-extrabold text-accent-soft tabular-nums">
                {scarcity.remainingCount}
                {scarcity.remainingUnit}
              </span>
              <span className="hidden text-[12px] text-white/55 lg:inline">
                · {scarcity.note}
              </span>
            </div>

            {/* CTA */}
            <Link
              to="/contact"
              className="btn btn-white ml-auto h-10 rounded-[12px] px-4 text-[14px]"
            >
              {scarcity.button} <ArrowRight size={14} />
            </Link>

            <button
              onClick={dismiss}
              aria-label="닫기"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white/55 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ScarcityBar;
