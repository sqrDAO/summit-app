'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import ReactionBar from '@/components/reactions/ReactionBar';

interface Team {
  name: string;
  logo: string;
}

interface Props {
  sessionId: string;
  teams: Team[];
  closed?: boolean;
}

// Pulls the active team index out of the URL hash so that scanning the LED
// projection's QR (which encodes the operator-selected team) lands the user
// on the correct tab. Falls back to 0 for invalid / missing values.
function readTeamFromHash(teamCount: number): number {
  if (typeof window === 'undefined') return 0;
  const match = window.location.hash.match(/^#team-(\d+)$/);
  if (!match) return 0;
  const idx = parseInt(match[1], 10);
  return Number.isInteger(idx) && idx >= 0 && idx < teamCount ? idx : 0;
}

export default function ShowcaseReactionSection({ sessionId, teams, closed = false }: Props) {
  // SSR-safe initial value (always 0); useEffect below upgrades to the hash value
  // once on the client to avoid a hydration mismatch.
  const [activeIndex, setActiveIndex] = useState(0);
  const teamReactionId = `${sessionId}-team-${activeIndex}`;

  useEffect(() => {
    const next = readTeamFromHash(teams.length);
    if (next !== 0) setActiveIndex(next);

    // Also respond to manual hash changes (e.g. user pastes a new deep link).
    function onHashChange() {
      setActiveIndex(readTeamFromHash(teams.length));
    }
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [teams.length]);

  return (
    <div className="mb-6">
      <p className="text-[#FFB800] text-xs font-bold uppercase tracking-wider mb-2">
        {closed ? 'Final Reactions' : 'React to a Team'}
      </p>
      <div className="flex gap-2 mb-3">
        {teams.map((team, i) => (
          <button
            key={team.name}
            onClick={() => setActiveIndex(i)}
            className={`flex-1 flex flex-col items-center gap-1.5 rounded p-2 border transition-colors ${
              i === activeIndex
                ? 'border-[#FFB800] bg-[#FFB800]/10'
                : 'border-white/10 bg-[#0D0D10] hover:border-white/30'
            }`}
          >
            <div className="relative w-full h-8">
              <Image src={team.logo} alt={team.name} fill sizes="80px" className="object-contain" />
            </div>
            <span className="text-[10px] font-medium text-center leading-tight text-white/70 whitespace-nowrap overflow-hidden text-ellipsis w-full">
              {team.name}
            </span>
          </button>
        ))}
      </div>
      <ReactionBar sessionId={teamReactionId} format="showcase" showLabels closed={closed} />
    </div>
  );
}
