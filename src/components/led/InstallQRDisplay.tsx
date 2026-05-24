'use client';

import { useEffect, useState } from 'react';

export default function InstallQRDisplay() {
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [appUrl, setAppUrl] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = window.location.origin;
    setAppUrl(url.replace(/^https?:\/\//, ''));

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
          {appUrl && (
            <p
              className="text-[#FFB800]/60 font-mono tracking-wider text-center"
              style={{ fontSize: 'clamp(0.4rem, 1vw, 0.9rem)' }}
            >
              {appUrl}
            </p>
          )}
        </div>

      </div>
    </div>
  );
}
