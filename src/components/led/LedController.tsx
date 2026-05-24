'use client';

import { useEffect, useRef, useState } from 'react';
import type { DebateSession, Session } from '@/types';
import PanelReactionDisplay from '@/components/reactions/PanelReactionDisplay';
import PanelQADisplay from '@/components/qa/PanelQADisplay';
import DebateReactionDisplay from '@/components/debates/DebateReactionDisplay';

type DisplayMode = 'session-reactions' | 'showcase-reactions' | 'session-qa' | 'debate-reactions';

interface Props {
  panelSessions: Session[];
  showcaseSessions: Session[];
  qaSessions: Session[];
  debates: DebateSession[];
}

const MODE_LABELS: Record<DisplayMode, string> = {
  'session-reactions': 'Panel Reactions',
  'showcase-reactions': 'Showcase Reactions',
  'session-qa': 'Q&A Feed',
  'debate-reactions': 'Debate Reactions',
};

function buildSessionOptions(list: Session[]) {
  return list.map((s, i) => ({ id: s.id, label: `Panel ${i + 1}` }));
}

export default function LedController({ panelSessions, showcaseSessions, qaSessions, debates }: Props) {
  const [mode, setMode] = useState<DisplayMode>('debate-reactions');
  const [sessionId, setSessionId] = useState(panelSessions[0]?.id ?? '');
  const [showcaseId, setShowcaseId] = useState(
    showcaseSessions[0] ? `${showcaseSessions[0].id}-team-0` : '',
  );
  const [debateId, setDebateId] = useState(debates[0]?.id ?? '');
  const [viewKey, setViewKey] = useState(0);
  const [fadeOverlay, setFadeOverlay] = useState(0);
  const [controlsOpen, setControlsOpen] = useState(true);
  const transitioning = useRef(false);

  // Toggle controls with Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setControlsOpen((v) => !v);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Black cross-fade, then swap, then fade back in
  function applySwitch(
    newMode: DisplayMode,
    newSessionId: string,
    newShowcaseId: string,
    newDebateId: string,
  ) {
    if (transitioning.current) return;
    transitioning.current = true;
    setFadeOverlay(1);
    setTimeout(() => {
      setMode(newMode);
      setSessionId(newSessionId);
      setShowcaseId(newShowcaseId);
      setDebateId(newDebateId);
      setViewKey((k) => k + 1);
      setFadeOverlay(0);
      transitioning.current = false;
    }, 280);
  }

  function handleModeChange(newMode: DisplayMode) {
    let newSessionId = sessionId;

    if (newMode === 'session-qa') {
      if (!qaSessions.find((s) => s.id === sessionId)) {
        newSessionId = qaSessions[0]?.id ?? '';
      }
    } else if (newMode === 'session-reactions') {
      if (!panelSessions.find((s) => s.id === sessionId)) {
        newSessionId = panelSessions[0]?.id ?? '';
      }
    }

    applySwitch(newMode, newSessionId, showcaseId, debateId);
  }

  function handleSelectorChange(id: string) {
    const newSessionId = mode === 'session-reactions' || mode === 'session-qa' ? id : sessionId;
    const newShowcaseId = mode === 'showcase-reactions' ? id : showcaseId;
    const newDebateId = mode === 'debate-reactions' ? id : debateId;
    applySwitch(mode, newSessionId, newShowcaseId, newDebateId);
  }

  // Selector options for the current mode
  const selectorOptions =
    mode === 'session-reactions'
      ? buildSessionOptions(panelSessions)
      : mode === 'showcase-reactions'
        ? showcaseSessions.flatMap((s) =>
            (s.showcaseTeams ?? []).map((team, i) => ({
              id: `${s.id}-team-${i}`,
              label: team.name,
            })),
          )
        : mode === 'session-qa'
          ? buildSessionOptions(qaSessions)
          : debates.map((d, i) => ({ id: d.id, label: `Debate ${i + 1}` }));

  const selectorValue =
    mode === 'showcase-reactions' ? showcaseId
      : mode === 'debate-reactions' ? debateId
      : sessionId;

  // Status label for the footer
  const statusLabel =
    mode === 'session-reactions'
      ? panelSessions.find((s) => s.id === sessionId)?.title ?? ''
      : mode === 'showcase-reactions'
        ? selectorOptions.find((o) => o.id === showcaseId)?.label ?? ''
        : mode === 'session-qa'
          ? qaSessions.find((s) => s.id === sessionId)?.title ?? ''
          : debates.find((d) => d.id === debateId)?.question ?? '';

  function renderView() {
    switch (mode) {
      case 'session-reactions': {
        const s = panelSessions.find((s) => s.id === sessionId) ?? panelSessions[0];
        if (!s) return null;
        return <PanelReactionDisplay key={viewKey} session={s} format="panel" />;
      }
      case 'showcase-reactions': {
        const match = showcaseId.match(/^(.+)-team-(\d+)$/);
        const s = match ? showcaseSessions.find((s) => s.id === match[1]) : showcaseSessions[0];
        const teamIndex = match ? parseInt(match[2], 10) : 0;
        const team = s?.showcaseTeams?.[teamIndex];
        if (!s || !team) return null;
        return (
          <PanelReactionDisplay
            key={viewKey}
            session={s}
            format="showcase"
            reactionSessionId={showcaseId}
            displayTitle={team.name}
            displayLogo={team.logo}
          />
        );
      }
      case 'session-qa': {
        const s = qaSessions.find((s) => s.id === sessionId) ?? qaSessions[0];
        if (!s) return null;
        return <PanelQADisplay key={viewKey} session={s} />;
      }
      case 'debate-reactions': {
        const d = debates.find((d) => d.id === debateId) ?? debates[0];
        if (!d) return null;
        return <DebateReactionDisplay key={viewKey} debate={d} />;
      }
    }
  }

  return (
    <>
      {renderView()}

      {/* Black cross-fade overlay */}
      <div
        className="fixed inset-0 pointer-events-none bg-black z-[55]"
        style={{ opacity: fadeOverlay, transition: 'opacity 0.28s ease-in-out' }}
      />

      {/* Toggle button — always visible, bottom-right */}
      <button
        className="fixed bottom-4 right-4 z-[65] bg-black/70 border border-white/20 text-white/60 hover:text-white text-[11px] font-mono px-3 py-1.5 rounded-sm backdrop-blur-sm hover:bg-black/90 transition-all select-none"
        onClick={() => setControlsOpen((v) => !v)}
      >
        {controlsOpen ? '✕ hide' : '⚙ controls'}
      </button>

      {/* Control panel — slides up from bottom */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-[60] bg-black/95 border-t border-white/10 backdrop-blur-md transition-transform duration-300 ease-in-out ${
          controlsOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="px-5 pt-4 pb-3 flex flex-wrap items-center gap-3">
          {/* Mode tabs */}
          <div className="flex gap-1 flex-wrap">
            {(Object.keys(MODE_LABELS) as DisplayMode[]).map((m) => (
              <button
                key={m}
                onClick={() => handleModeChange(m)}
                className={`px-3 py-1.5 rounded-sm text-[11px] font-bold uppercase tracking-wider transition-colors ${
                  mode === m
                    ? 'bg-[#FFB800] text-black'
                    : 'text-white/50 hover:text-white border border-white/20 hover:border-white/40'
                }`}
              >
                {MODE_LABELS[m]}
              </button>
            ))}
          </div>

          {/* Session / debate selector */}
          <select
            value={selectorValue}
            onChange={(e) => handleSelectorChange(e.target.value)}
            className="flex-1 min-w-0 max-w-sm bg-white/5 border border-white/20 text-white text-[11px] rounded-sm px-2 py-1.5 focus:outline-none focus:border-[#FFB800]"
          >
            {selectorOptions.map((opt) => (
              <option key={opt.id} value={opt.id} className="bg-black text-white">
                {opt.label}
              </option>
            ))}
          </select>

          {/* Keynote Speech link */}
          <a
            href="/led/keynote"
            className="px-3 py-1.5 rounded-sm text-[11px] font-bold uppercase tracking-wider border border-[#FFB800]/40 text-[#FFB800]/70 hover:text-[#FFB800] hover:border-[#FFB800] transition-colors"
          >
            Keynote Speech ↗
          </a>

          {/* Install QR link */}
          <a
            href="/led/install"
            className="px-3 py-1.5 rounded-sm text-[11px] font-bold uppercase tracking-wider border border-white/20 text-white/50 hover:text-white hover:border-white/40 transition-colors"
          >
            Install QR ↗
          </a>
        </div>

        {/* Status line */}
        <div className="px-5 pb-3 flex items-center gap-3 text-[10px] font-mono text-white/30">
          <span>ESC to toggle</span>
          <span className="text-white/10">·</span>
          <span className="text-[#FFB800]/60">{MODE_LABELS[mode]}</span>
          {statusLabel && (
            <>
              <span className="text-white/10">·</span>
              <span className="truncate max-w-xs">{statusLabel}</span>
            </>
          )}
        </div>
      </div>
    </>
  );
}
