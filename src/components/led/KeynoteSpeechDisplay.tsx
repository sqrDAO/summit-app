'use client';

import { useEffect, useRef, useState } from 'react';
import type { KeynoteSpeech } from '@/data/keynoteSpeeches';

interface Props {
  speech: KeynoteSpeech;
}

const PACE_OPTIONS = [0.5, 1, 1.5, 2] as const;
type Pace = (typeof PACE_OPTIONS)[number];

export default function KeynoteSpeechDisplay({ speech }: Props) {
  const { slides } = speech;

  const [idx, setIdx] = useState(0);
  const [fadeOverlay, setFadeOverlay] = useState(0);
  const [controlsOpen, setControlsOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [pace, setPace] = useState<Pace>(1);
  const [elapsed, setElapsed] = useState(0);
  const transitioning = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const slide = slides[idx];
  const isDeclaration = slide.id === 's13';
  const isTitle = slide.type === 'title';

  // Scale font sizes down for longer slides so text always fits the screen.
  const combinedLen = slide.en.length + slide.vn.length;
  const enFontSize =
    combinedLen < 300  ? 'clamp(1.8rem, 5.5vh, 4.5rem)' :
    combinedLen < 500  ? 'clamp(1.4rem, 4.0vh, 3.4rem)' :
    combinedLen < 700  ? 'clamp(1.1rem, 3.0vh, 2.6rem)' :
                         'clamp(0.9rem, 2.4vh, 2.1rem)';
  const vnFontSize =
    combinedLen < 300  ? 'clamp(0.9rem, 2.0vh, 1.6rem)' :
    combinedLen < 500  ? 'clamp(0.75rem, 1.6vh, 1.3rem)' :
    combinedLen < 700  ? 'clamp(0.65rem, 1.3vh, 1.1rem)' :
                         'clamp(0.6rem, 1.1vh, 1.0rem)';
  const adjustedMs = slide.durationMs / pace;
  const progress = adjustedMs >= 99000 ? 1 : Math.min(elapsed / adjustedMs, 1);

  function goTo(i: number) {
    const next = Math.max(0, Math.min(slides.length - 1, i));
    if (next === idx || transitioning.current) return;
    transitioning.current = true;
    setFadeOverlay(1);
    setTimeout(() => {
      setIdx(next);
      setElapsed(0);
      setFadeOverlay(0);
      transitioning.current = false;
    }, 280);
  }

  // Auto-advance timer
  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (intervalRef.current) clearInterval(intervalRef.current);
    setElapsed(0);

    if (paused || slide.durationMs >= 99000) return;

    intervalRef.current = setInterval(() => {
      setElapsed((e) => Math.min(e + 100, adjustedMs));
    }, 100);

    timerRef.current = setTimeout(() => {
      if (idx < slides.length - 1) goTo(idx + 1);
    }, adjustedMs);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, paused, pace]);

  // Keyboard handler
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setControlsOpen((v) => !v);
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        goTo(idx + 1);
      }
      if (e.key === 'ArrowLeft') goTo(idx - 1);
      if (e.key === 'p' || e.key === 'P') setPaused((v) => !v);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  function renderSlideContent() {
    if (isTitle) {
      return (
        <div className="flex flex-col items-center justify-center text-center gap-[2.5vh] w-full">
          <p className="text-[#FFB800] text-xs font-bold uppercase tracking-[0.5em]">
            Web3 Builders&apos; Summit 2026 · Opening Remarks
          </p>
          <h1
            className="font-[family-name:var(--font-anton)] uppercase leading-tight text-white whitespace-pre-line"
            style={{ fontSize: 'clamp(2.5rem, 7vh, 6rem)' }}
          >
            {slide.en}
          </h1>
          <div className="w-16 h-px bg-[#FFB800]" />
          <p
            className="text-white/40 whitespace-pre-line"
            style={{ fontSize: 'clamp(0.9rem, 2vh, 1.6rem)' }}
          >
            {slide.vn}
          </p>
          <div className="w-16 h-px bg-white/10 mt-[1vh]" />
          <p
            className="text-white/50 italic"
            style={{ fontSize: 'clamp(0.8rem, 1.8vh, 1.4rem)' }}
          >
            {speech.speaker.en}
          </p>
        </div>
      );
    }

    if (isDeclaration) {
      return (
        <div className="flex flex-col items-center justify-center text-center gap-[3vh] w-full">
          <p
            className="font-bold leading-snug text-[#FFB800]"
            style={{ fontSize: enFontSize }}
          >
            {slide.en}
          </p>
          <div className="flex items-center gap-3">
            <div className="h-px w-12 bg-[#FFB800]/30" />
            <div className="w-6 h-px bg-[#FFB800]" />
            <div className="h-px w-12 bg-[#FFB800]/30" />
          </div>
          <p
            className="text-white/40 italic"
            style={{ fontSize: vnFontSize }}
          >
            {slide.vn}
          </p>
        </div>
      );
    }

    return (
      <div className="flex flex-col justify-center gap-[2.5vh] w-full">
        <p
          className="font-bold leading-snug text-white"
          style={{ fontSize: enFontSize }}
        >
          {slide.en}
        </p>
        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <div className="w-8 h-px bg-[#FFB800]" />
          <div className="h-px flex-1 bg-white/10" />
        </div>
        <p
          className="text-white/40 leading-relaxed"
          style={{ fontSize: vnFontSize }}
        >
          {slide.vn}
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black text-white flex flex-col">
        {/* Header */}
        <header className="flex-shrink-0 px-8 py-3 border-b border-[#FFB800]/20 flex items-center justify-between">
          <span className="font-mono text-xs text-[#A1A1AA]">
            {idx + 1} / {slides.length}
          </span>
          <span className="font-[family-name:var(--font-anton)] uppercase text-[#FFB800] tracking-[0.3em] text-xs">
            Keynote
          </span>
          <span className="font-[family-name:var(--font-anton)] uppercase text-white/30 tracking-widest text-xs hidden sm:block">
            Web3 Builders&apos; Summit · LFBUIDL 2026
          </span>
        </header>

        {/* Progress bar */}
        <div className="h-0.5 bg-white/5 flex-shrink-0">
          <div
            className="h-full bg-[#FFB800]"
            style={{
              width: `${progress * 100}%`,
              transition: paused ? 'none' : 'width 0.1s linear',
            }}
          />
        </div>

        {/* Main content */}
        <main className="flex-1 flex items-center px-12 py-8 min-h-0">
          <div className="max-w-5xl mx-auto w-full">{renderSlideContent()}</div>
        </main>

        {/* Footer */}
        <footer className="flex-shrink-0 px-8 py-2 border-t border-[#FFB800]/20 flex items-center justify-between text-xs text-[#A1A1AA]">
          <span className="italic truncate max-w-xs">{speech.speaker.en}</span>
          <span className="text-white/20 text-[10px] hidden sm:block">
            {paused ? '⏸ paused' : isDeclaration ? '—' : `~${Math.round((adjustedMs - elapsed) / 1000)}s`}
          </span>
        </footer>
      </div>

      {/* Black cross-fade overlay */}
      <div
        className="fixed inset-0 pointer-events-none bg-black z-[55]"
        style={{ opacity: fadeOverlay, transition: 'opacity 0.28s ease-in-out' }}
      />

      {/* Toggle button */}
      <button
        className="fixed bottom-4 right-4 z-[65] bg-black/70 border border-white/20 text-white/60 hover:text-white text-[11px] font-mono px-3 py-1.5 rounded-sm backdrop-blur-sm hover:bg-black/90 transition-all select-none"
        onClick={() => setControlsOpen((v) => !v)}
      >
        {controlsOpen ? '✕ hide' : '⚙ controls'}
      </button>

      {/* Control panel */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-[60] bg-black/95 border-t border-white/10 backdrop-blur-md transition-transform duration-300 ease-in-out ${
          controlsOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="px-5 pt-4 pb-3 flex flex-wrap items-center gap-3">
          {/* Pause / Resume */}
          <button
            onClick={() => setPaused((v) => !v)}
            className={`px-3 py-1.5 rounded-sm text-[11px] font-bold uppercase tracking-wider transition-colors ${
              paused
                ? 'bg-[#FFB800] text-black'
                : 'text-white/50 hover:text-white border border-white/20 hover:border-white/40'
            }`}
          >
            {paused ? '▶ Resume' : '⏸ Pause'}
          </button>

          {/* Pace */}
          <div className="flex gap-1">
            {PACE_OPTIONS.map((p) => (
              <button
                key={p}
                onClick={() => setPace(p)}
                className={`px-3 py-1.5 rounded-sm text-[11px] font-bold uppercase tracking-wider transition-colors ${
                  pace === p
                    ? 'bg-[#FFB800] text-black'
                    : 'text-white/50 hover:text-white border border-white/20 hover:border-white/40'
                }`}
              >
                {p}×
              </button>
            ))}
          </div>

          {/* Prev / Next */}
          <button
            onClick={() => goTo(idx - 1)}
            disabled={idx === 0}
            className="px-3 py-1.5 rounded-sm text-[11px] font-bold uppercase tracking-wider border border-white/20 text-white/50 hover:text-white hover:border-white/40 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            ← Prev
          </button>
          <button
            onClick={() => goTo(idx + 1)}
            disabled={idx === slides.length - 1}
            className="px-3 py-1.5 rounded-sm text-[11px] font-bold uppercase tracking-wider border border-white/20 text-white/50 hover:text-white hover:border-white/40 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            Next →
          </button>

          {/* Jump-to */}
          <select
            value={idx}
            onChange={(e) => goTo(Number(e.target.value))}
            className="flex-1 min-w-0 max-w-sm bg-white/5 border border-white/20 text-white text-[11px] rounded-sm px-2 py-1.5 focus:outline-none focus:border-[#FFB800]"
          >
            {slides.map((s, i) => (
              <option key={s.id} value={i} className="bg-black text-white">
                {i + 1}. {s.vn.slice(0, 60)}{s.vn.length > 60 ? '…' : ''}
              </option>
            ))}
          </select>

          {/* Back to LED hub */}
          <a
            href="/led"
            className="px-3 py-1.5 rounded-sm text-[11px] font-bold uppercase tracking-wider border border-white/20 text-white/50 hover:text-white hover:border-white/40 transition-colors"
          >
            ← LED Hub
          </a>
        </div>

        {/* Status line */}
        <div className="px-5 pb-3 flex items-center gap-3 text-[10px] font-mono text-white/30">
          <span>ESC to toggle</span>
          <span className="text-white/10">·</span>
          <span>← → to skip</span>
          <span className="text-white/10">·</span>
          <span>P to pause</span>
          <span className="text-white/10">·</span>
          <span className="text-[#FFB800]/60">Keynote</span>
          <span className="text-white/10">·</span>
          <span>Slide {idx + 1} of {slides.length}</span>
          {!isDeclaration && (
            <>
              <span className="text-white/10">·</span>
              <span>{pace}× pace</span>
            </>
          )}
        </div>
      </div>
    </>
  );
}
