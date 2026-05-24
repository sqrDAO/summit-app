'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { app } from '@/lib/firebase';
import { getDeviceId } from '@/lib/deviceId';
import type { PanelQuestion } from '@/types';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let _db: any;

async function getDb() {
  if (!_db) {
    const { getFirestore } = await import('firebase/firestore');
    if (!_db) _db = getFirestore(app);
  }
  return _db;
}

function upvotedStorageKey(sessionId: string, deviceId: string) {
  return `summit_qa_upvoted_${sessionId}_${deviceId}`;
}

function readUpvotedFromStorage(sessionId: string, deviceId: string): Set<string> {
  if (typeof window === 'undefined' || !deviceId) return new Set();
  try {
    const raw = localStorage.getItem(upvotedStorageKey(sessionId, deviceId));
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed) : new Set();
  } catch {
    return new Set();
  }
}

function writeUpvotedToStorage(sessionId: string, deviceId: string, set: Set<string>) {
  if (typeof window === 'undefined' || !deviceId) return;
  try {
    localStorage.setItem(upvotedStorageKey(sessionId, deviceId), JSON.stringify(Array.from(set)));
  } catch {
    // Storage full or disabled — fall back to in-memory only, no crash.
  }
}

interface UsePanelQAOptions {
  // LED projection views never upvote — skip per-question tracking to save reads.
  readOnly?: boolean;
}

interface UsePanelQAResult {
  questions: PanelQuestion[];
  loading: boolean;
  error: string | null;
  submit: (text: string) => Promise<void>;
  upvote: (qid: string) => Promise<void>;
  deviceId: string;
}

export function usePanelQA(sessionId: string, options: UsePanelQAOptions = {}): UsePanelQAResult {
  const { readOnly = false } = options;

  const [questions, setQuestions] = useState<PanelQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [upvotedSet, setUpvotedSet] = useState<Set<string>>(new Set());
  const deviceIdRef = useRef<string>('');

  if (!deviceIdRef.current) deviceIdRef.current = getDeviceId();
  const deviceId = deviceIdRef.current;

  // Seed upvotedSet from localStorage whenever sessionId changes — this both
  // (a) eliminates the per-question N+1 getDoc hydration we used to do, and
  // (b) resets stale state when switching between panel sessions.
  useEffect(() => {
    if (readOnly) {
      setUpvotedSet(new Set());
      return;
    }
    setUpvotedSet(readUpvotedFromStorage(sessionId, deviceId));
  }, [sessionId, deviceId, readOnly]);

  // Live questions stream. No limit — per-change deltas are efficient over the
  // wire (only the modified doc is sent), and cold-start cost is bounded by how
  // many questions a session actually accumulates (realistically < 100).
  useEffect(() => {
    let unsub: (() => void) | undefined;
    let cancelled = false;
    setLoading(true);
    setError(null);

    (async () => {
      const db = await getDb();
      if (cancelled) return;
      const { collection, onSnapshot, query, orderBy } = await import('firebase/firestore');
      if (cancelled) return;

      const q = query(
        collection(db, 'panelQA', sessionId, 'questions'),
        orderBy('createdAt', 'desc'),
      );
      unsub = onSnapshot(
        q,
        (snap) => {
          const next: PanelQuestion[] = snap.docs.map((d) => {
            const data = d.data() as { text: string; createdAt?: { toMillis?: () => number }; upvoteCount?: number };
            const millis = typeof data.createdAt?.toMillis === 'function' ? data.createdAt.toMillis() : 0;
            return {
              id: d.id,
              text: data.text,
              createdAt: millis,
              upvoteCount: data.upvoteCount ?? 0,
              hasUpvoted: false,
            };
          });
          next.sort((a, b) => (b.upvoteCount - a.upvoteCount) || (b.createdAt - a.createdAt));
          setQuestions(next);
          setLoading(false);
        },
        (e) => {
          setError(e.message || 'Connection lost');
          setLoading(false);
        },
      );
    })();

    return () => { cancelled = true; unsub?.(); };
  }, [sessionId]);

  const submit = useCallback(async (rawText: string) => {
    const text = rawText.trim();
    if (!text || text.length > 280) {
      throw new Error('Question must be 1–280 characters');
    }

    const db = await getDb();
    const { collection, addDoc, serverTimestamp } = await import('firebase/firestore');
    // Let exceptions propagate to the caller so the form can decide whether
    // to clear the textarea / start the cooldown.
    await addDoc(collection(db, 'panelQA', sessionId, 'questions'), {
      text,
      authorUid: deviceId,
      upvoteCount: 0,
      createdAt: serverTimestamp(),
    });
  }, [sessionId, deviceId]);

  const upvote = useCallback(async (qid: string) => {
    if (readOnly) return;
    if (upvotedSet.has(qid)) return;

    // Optimistic UI: lock immediately to prevent double-tap. Persist to
    // localStorage so a refresh / reconnect doesn't re-show the upvote button.
    setUpvotedSet((prev) => {
      const next = new Set(prev).add(qid);
      writeUpvotedToStorage(sessionId, deviceId, next);
      return next;
    });

    const db = await getDb();
    const { doc, runTransaction, serverTimestamp } = await import('firebase/firestore');
    const questionRef = doc(db, 'panelQA', sessionId, 'questions', qid);
    const upvoterRef = doc(db, 'panelQA', sessionId, 'questions', qid, 'upvoters', deviceId);

    try {
      await runTransaction(db, async (tx) => {
        const [qSnap, upSnap] = await Promise.all([tx.get(questionRef), tx.get(upvoterRef)]);
        if (!qSnap.exists() || upSnap.exists()) return;
        tx.set(upvoterRef, { createdAt: serverTimestamp() });
        tx.update(questionRef, { upvoteCount: (qSnap.data().upvoteCount ?? 0) + 1 });
      });
    } catch {
      // Roll back optimistic lock so the user can retry, and remove from cache.
      // Errors are swallowed (not surfaced as toast) — the visible un-disable
      // of the button is the feedback. Live snapshot will also reconcile any
      // partial state on its next tick.
      setUpvotedSet((prev) => {
        const next = new Set(prev);
        next.delete(qid);
        writeUpvotedToStorage(sessionId, deviceId, next);
        return next;
      });
    }
  }, [sessionId, deviceId, upvotedSet, readOnly]);

  // Decorate questions with hasUpvoted before returning.
  const decorated = readOnly
    ? questions
    : questions.map((q) => ({ ...q, hasUpvoted: upvotedSet.has(q.id) }));

  return { questions: decorated, loading, error, submit, upvote, deviceId };
}
