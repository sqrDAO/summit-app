'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import type { ReactionKey } from '@/types';
import { app } from '@/lib/firebase';
import { getClientId } from '@/lib/clientId';

export interface ReactionEvent {
  id: string;
  key: ReactionKey;
  cid: string;
}

type Counts = Partial<Record<ReactionKey, number>>;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let _db: any;

async function getDb() {
  if (!_db) {
    const { getFirestore } = await import('firebase/firestore');
    if (!_db) _db = getFirestore(app);
  }
  return _db;
}

// Client-side throttle: drop reactions from a single device once it exceeds
// THROTTLE_MAX writes within THROTTLE_WINDOW_MS. Generous enough that honest
// users tapping along to a panel highlight (~3/sec) never notice, strict
// enough to stop DevTools-driven abuse spamming 100s/sec. The aggregate
// Firestore doc still contends under legitimate fan-out from many users —
// that requires sharding, this just bounds one device's contribution.
const THROTTLE_MAX = 5;
const THROTTLE_WINDOW_MS = 1000;

interface UseSessionReactionsOptions {
  // 'full'        — subscribe to both aggregate counts and event stream (LED display)
  // 'counts-only' — subscribe only to aggregate counts (mobile, closed debates showing results)
  // 'send-only'   — no subscriptions, just sendReaction (mobile, open reactions)
  // Each event-stream subscriber costs 1 Firestore read per peer broadcast,
  // which doesn't scale to many mobile viewers — so default mobile usage is
  // 'send-only', and switching to 'counts-only' for a closed debate adds back
  // only the cheap single-doc counts subscription.
  mode?: 'full' | 'counts-only' | 'send-only';
}

export function useSessionReactions(sessionId: string, options: UseSessionReactionsOptions = {}) {
  const { mode = 'full' } = options;
  const [counts, setCounts] = useState<Counts>({});
  const [recentEvents, setRecentEvents] = useState<ReactionEvent[]>([]);
  const [countsLoading, setCountsLoading] = useState(true);
  const mountTimeRef = useRef<Date>(new Date(Date.now() - 5000));
  const clientIdRef = useRef<string>('');
  // Sliding window of recent send timestamps for client-side throttle.
  const sendTimestampsRef = useRef<number[]>([]);

  if (!clientIdRef.current && typeof window !== 'undefined') {
    clientIdRef.current = getClientId();
  }

  // Live aggregate counts — skip entirely in send-only mode.
  useEffect(() => {
    if (mode === 'send-only') {
      setCountsLoading(false);
      return;
    }
    let unsub: (() => void) | undefined;
    let cancelled = false;

    (async () => {
      const db = await getDb();
      if (cancelled) return;
      const { doc, onSnapshot } = await import('firebase/firestore');
      if (cancelled) return;
      unsub = onSnapshot(
        doc(db, 'reactions', sessionId),
        (snap) => {
          setCounts(snap.exists() ? (snap.data() as Counts) : {});
          setCountsLoading(false);
        },
        () => setCountsLoading(false),
      );
    })();

    return () => { cancelled = true; unsub?.(); };
  }, [sessionId, mode]);

  // Live event stream — skip in send-only AND counts-only modes (this is the
  // big read sink: every reaction event broadcasts to every subscriber).
  useEffect(() => {
    if (mode === 'send-only' || mode === 'counts-only') return;
    let unsub: (() => void) | undefined;
    let cancelled = false;
    const mountTime = mountTimeRef.current;

    (async () => {
      const db = await getDb();
      if (cancelled) return;
      const { collection, onSnapshot, query, where, orderBy, limit, Timestamp } = await import('firebase/firestore');
      if (cancelled) return;
      const q = query(
        collection(db, 'reactions', sessionId, 'events'),
        where('ts', '>', Timestamp.fromDate(mountTime)),
        orderBy('ts', 'desc'),
        limit(50),
      );
      unsub = onSnapshot(q, (snap) => {
        const fresh: ReactionEvent[] = [];
        snap.docChanges().forEach((change) => {
          if (change.type === 'added') {
            const data = change.doc.data() as { key: ReactionKey; cid?: string };
            fresh.push({ id: change.doc.id, key: data.key, cid: data.cid ?? '' });
          }
        });
        if (fresh.length > 0) {
          setRecentEvents((prev) => [...prev, ...fresh].slice(-100));
        }
      });
    })();

    return () => { cancelled = true; unsub?.(); };
  }, [sessionId, mode]);

  const sendReaction = useCallback(async (key: ReactionKey) => {
    // Throttle: silently drop excess taps within the sliding window so that
    // a single device can't saturate the aggregate doc. The caller (ReactionBar)
    // still spawns a local floater, so the user's tap feels responsive even
    // when the write is suppressed.
    const now = Date.now();
    const cutoff = now - THROTTLE_WINDOW_MS;
    sendTimestampsRef.current = sendTimestampsRef.current.filter((t) => t > cutoff);
    if (sendTimestampsRef.current.length >= THROTTLE_MAX) return;
    sendTimestampsRef.current.push(now);

    const cid = clientIdRef.current || getClientId();
    const db = await getDb();
    const { doc, collection, serverTimestamp, increment, writeBatch } = await import('firebase/firestore');
    const reactionsRef = doc(db, 'reactions', sessionId);
    const eventRef = doc(collection(db, 'reactions', sessionId, 'events'));

    const batch = writeBatch(db);
    batch.set(reactionsRef, { [key]: increment(1) }, { merge: true });
    batch.set(eventRef, { key, cid, ts: serverTimestamp() });
    await batch.commit();
  }, [sessionId]);

  return {
    counts,
    recentEvents,
    sendReaction,
    clientId: clientIdRef.current,
    loading: countsLoading,
  };
}
