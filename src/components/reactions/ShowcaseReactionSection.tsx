'use client';

import { useState } from 'react';
import Image from 'next/image';
import ReactionBar from '@/components/reactions/ReactionBar';

interface Team {
  name: string;
  logo: string;
}

interface Props {
  sessionId: string;
  teams: Team[];
}

export default function ShowcaseReactionSection({ sessionId, teams }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const teamReactionId = `${sessionId}-team-${activeIndex}`;

  return (
    <div className="mb-6">
      <p className="text-[#FFB800] text-xs font-bold uppercase tracking-wider mb-2">
        React to a Team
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
      <ReactionBar sessionId={teamReactionId} format="showcase" showLabels />
    </div>
  );
}
