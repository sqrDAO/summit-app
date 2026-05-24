import type { ReactionDef, ReactionFormat, Session, SessionType } from '@/types';

const PANEL_REACTIONS: ReactionDef[] = [
  { key: 'agree', emoji: '✅', label: 'Agree' },
  { key: 'clarify', emoji: '🤔', label: 'Clarify' },
  { key: 'challenge', emoji: '❌', label: 'Challenge' },
];

const SHOWCASE_REACTIONS: ReactionDef[] = [
  { key: 'follow', emoji: '👍', label: 'Worth following' },
  { key: 'unclear', emoji: '🤔', label: 'Unclear' },
  { key: 'challenge', emoji: '❌', label: 'Challenge' },
];

const DEBATE_REACTIONS: ReactionDef[] = [
  { key: 'bullish', emoji: '🐂', label: 'Bullish' },
  { key: 'bearish', emoji: '🐻', label: 'Bearish' },
  { key: 'neutral', emoji: '⚖️', label: 'Neutral' },
];

const FORMAT_BY_TYPE: Partial<Record<SessionType, ReactionFormat>> = {
  panel: 'panel',
  debate: 'debate',
  showcase: 'showcase',
};

export function getReactionFormat(type: SessionType): ReactionFormat | null {
  return FORMAT_BY_TYPE[type] ?? null;
}

export function getReactionsForFormat(format: ReactionFormat): ReactionDef[] {
  if (format === 'panel') return PANEL_REACTIONS;
  if (format === 'debate') return DEBATE_REACTIONS;
  return SHOWCASE_REACTIONS;
}

export function getReactionsForSession(session: Pick<Session, 'type'>): ReactionDef[] | null {
  const format = getReactionFormat(session.type);
  return format ? getReactionsForFormat(format) : null;
}
