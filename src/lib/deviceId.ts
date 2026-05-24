const STORAGE_KEY = 'summit_device_id';

function generateId(): string {
  if (typeof crypto !== 'undefined') {
    if (typeof crypto.randomUUID === 'function') return crypto.randomUUID();
    // Older browsers (iOS Safari < 15.4) lack randomUUID but still expose
    // getRandomValues — 16 random bytes is cryptographically safe and avoids
    // the millisecond-collision risk of Date.now() + Math.random() at scale.
    if (typeof crypto.getRandomValues === 'function') {
      const bytes = new Uint8Array(16);
      crypto.getRandomValues(bytes);
      return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
    }
  }
  // Last-resort fallback for browsers without any crypto API.
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function getDeviceId(): string {
  if (typeof window === 'undefined') return '';
  let id = localStorage.getItem(STORAGE_KEY);
  if (!id) {
    id = generateId().slice(0, 64);
    localStorage.setItem(STORAGE_KEY, id);
  }
  return id;
}
