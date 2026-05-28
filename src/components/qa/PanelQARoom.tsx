'use client';

import PageWrapper from '@/components/layout/PageWrapper';
import TopBar from '@/components/layout/TopBar';
import Badge from '@/components/ui/Badge';
import QuestionForm from './QuestionForm';
import QuestionCard from './QuestionCard';
import { usePanelQA } from '@/hooks/usePanelQA';
import { formatTime } from '@/lib/utils';
import { getAnswersForSession } from '@/data/speakerAnswers';
import { getSpeakerById } from '@/data/speakers';
import type { Session } from '@/types';

interface PanelQARoomProps {
  session: Session;
}

export default function PanelQARoom({ session }: PanelQARoomProps) {
  const { questions, loading, error, submit, upvote } = usePanelQA(session.id);
  const closed = !!session.qaClosed;
  const answers = getAnswersForSession(session.id);

  return (
    <PageWrapper>
      <TopBar title="Audience Q&A" backHref={`/sessions/${session.id}`} />

      <div className="flex items-center gap-2 mb-3 flex-wrap">
        <Badge variant="blue">Panel</Badge>
        <Badge variant="gray">{formatTime(session.startTime)} – {formatTime(session.endTime)}</Badge>
        {closed ? <Badge variant="gray">Closed</Badge> : <Badge variant="gold">Anonymous</Badge>}
      </div>

      <h1 className="font-[family-name:var(--font-anton)] text-white text-2xl leading-snug uppercase mb-4">
        {session.title}
      </h1>

      {closed ? (
        <div className="mb-6 rounded border border-white/10 bg-white/5 px-4 py-3 text-[#A1A1AA] text-sm">
          Q&amp;A has ended. Questions and votes are shown below for reference.
        </div>
      ) : (
        <>
          <p className="text-[#A1A1AA] text-sm leading-relaxed mb-6">
            Submit a question, query, or challenge for the speakers. Top-upvoted questions appear on the LED screen and get answered first.
          </p>
          <QuestionForm onSubmit={submit} />
        </>
      )}

      {error && (
        <div className="mb-4 rounded border border-red-500/30 bg-red-500/10 px-3 py-2 text-red-400 text-xs" role="alert">
          Connection lost — questions may be out of date.
        </div>
      )}

      <div className="flex items-center justify-between mb-3">
        <h2 className="font-[family-name:var(--font-anton)] text-white text-lg uppercase">
          {closed ? 'Questions' : 'Live Questions'}
        </h2>
        <span className="text-[#A1A1AA] text-xs">
          {loading ? '…' : `${questions.length} total`}
        </span>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-20 bg-white/5 rounded animate-pulse" />
          ))}
        </div>
      ) : questions.length === 0 ? (
        <div className="text-center py-10 text-[#A1A1AA] text-sm border border-dashed border-white/10 rounded">
          No questions were submitted.
        </div>
      ) : (
        <div>
          {questions.map((q) => (
            <QuestionCard key={q.id} question={q} onUpvote={upvote} readOnly={closed} />
          ))}
        </div>
      )}
      {closed && answers.length > 0 && (
        <div className="mt-8">
          <h2 className="font-[family-name:var(--font-anton)] text-white text-lg uppercase mb-4">
            Speaker Responses
          </h2>
          <div className="space-y-4">
            {answers.map((a, i) => {
              const speaker = getSpeakerById(a.speakerId);
              return (
                <div key={i} className="bg-[#0D0D10] border border-white/10 rounded p-4">
                  <p className="text-[#FFB800] text-xs font-bold uppercase tracking-wider mb-1">
                    {speaker?.name ?? a.speakerId}
                  </p>
                  <p className="text-white text-sm font-semibold leading-snug mb-3">{a.question}</p>
                  <ul className="space-y-2">
                    {a.bullets.map((b, j) => (
                      <li key={j} className="flex gap-2 text-[#A1A1AA] text-sm leading-relaxed">
                        <span className="text-[#FFB800] mt-0.5 flex-shrink-0">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </PageWrapper>
  );
}
