'use client';

import { useEffect, useState } from 'react';

export default function InstallQRDisplay() {
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [controlsOpen, setControlsOpen] = useState(true);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setControlsOpen((v) => !v);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = window.location.origin;

    let cancelled = false;
    (async () => {
      const QRCode = (await import('qrcode')).default;
      const png = await QRCode.toDataURL(url, {
        margin: 2,
        width: 600,
        color: { dark: '#000000', light: '#FFB800' },
      });
      if (!cancelled) setQrDataUrl(png);
    })();
    return () => { cancelled = true; };
  }, []);

  return (
    <>
    <div className="fixed inset-0 bg-black flex items-center justify-center">
      <div className="w-full h-full flex items-center px-[5vw] gap-[4vw]">

        {/* Left: branding + headline + instructions */}
        <div className="flex-1 flex flex-col justify-center gap-[2vh] min-w-0">
          <p
            className="text-[#FFB800] font-bold uppercase tracking-[0.3em]"
            style={{ fontSize: 'clamp(0.5rem, 1.2vw, 1.1rem)' }}
          >
            Web3 Builders&apos; Summit · LFBUIDL 2026
          </p>

          <h1
            className="font-black uppercase leading-[0.95] tracking-tight text-white"
            style={{ fontSize: 'clamp(2rem, 7vw, 8rem)' }}
          >
            Scan to<br />Install
          </h1>

          <p
            className="text-white/50 font-light"
            style={{ fontSize: 'clamp(0.7rem, 1.6vw, 1.4rem)' }}
          >
            Get the event app on your phone
          </p>

          {/* Platform instructions */}
          <div
            className="flex gap-[3vw] mt-[1vh]"
            style={{ fontSize: 'clamp(0.5rem, 1.1vw, 1rem)' }}
          >
            <div className="flex flex-col gap-[0.4vh]">
              <span className="text-white/40 font-mono uppercase tracking-wider" style={{ fontSize: 'clamp(0.4rem, 0.8vw, 0.75rem)' }}>
                Android
              </span>
              <span className="text-white/70">Scan &amp; tap &ldquo;Add to Home Screen&rdquo;</span>
            </div>
            <div className="w-px self-stretch bg-white/10" />
            <div className="flex flex-col gap-[0.4vh]">
              <span className="text-white/40 font-mono uppercase tracking-wider" style={{ fontSize: 'clamp(0.4rem, 0.8vw, 0.75rem)' }}>
                iPhone
              </span>
              <span className="text-white/70">Scan, tap Share → &ldquo;Add to Home Screen&rdquo;</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-px self-[30%] bg-white/10 flex-shrink-0" style={{ height: '60%' }} />

        {/* Right: QR code */}
        <div className="flex-shrink-0 flex flex-col items-center gap-[1.5vh]" style={{ width: 'clamp(160px, 28vw, 400px)' }}>
          <div className="bg-[#FFB800] p-[1.2vw] rounded-lg shadow-2xl shadow-[#FFB800]/20 w-full aspect-square flex items-center justify-center">
            {qrDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={qrDataUrl} alt="Scan to install" className="w-full h-full" />
            ) : (
              <div className="w-full h-full bg-[#FFB800]/30 animate-pulse rounded" />
            )}
          </div>
        </div>

      </div>
    </div>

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
        <a
          href="/led"
          className="px-3 py-1.5 rounded-sm text-[11px] font-bold uppercase tracking-wider border border-white/20 text-white/50 hover:text-white hover:border-white/40 transition-colors"
        >
          ← LED Controller
        </a>
        <a
          href="/led/keynote"
          className="px-3 py-1.5 rounded-sm text-[11px] font-bold uppercase tracking-wider border border-[#FFB800]/40 text-[#FFB800]/70 hover:text-[#FFB800] hover:border-[#FFB800] transition-colors"
        >
          Keynote Speech ↗
        </a>
      </div>
      <div className="px-5 pb-3 flex items-center gap-3 text-[10px] font-mono text-white/30">
        <span>ESC to toggle</span>
        <span className="text-white/10">·</span>
        <span className="text-[#FFB800]/60">Install QR</span>
      </div>
    </div>
  </>
  );
}
