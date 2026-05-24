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
        width: 400,
        color: { dark: '#000000', light: '#FFB800' },
      });
      if (!cancelled) setQrDataUrl(png);
    })();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center gap-8">
      {/* Header */}
      <div className="text-center">
        <p className="text-white/40 text-sm font-mono uppercase tracking-[0.3em] mb-2">
          Web3 Builders&apos; Summit 2026
        </p>
        <h1 className="text-white text-5xl font-black uppercase tracking-tight leading-none">
          Scan to Install
        </h1>
        <p className="text-white/50 text-xl mt-3 font-light">
          Get the event app on your phone
        </p>
      </div>

      {/* QR Code */}
      <div className="bg-[#FFB800] p-4 rounded-lg shadow-2xl shadow-[#FFB800]/20">
        {qrDataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={qrDataUrl} alt="Scan to install the app" width={400} height={400} />
        ) : (
          <div className="w-[400px] h-[400px] bg-[#FFB800]/30 animate-pulse rounded" />
        )}
      </div>

      {/* URL */}
      {appUrl && (
        <p className="text-[#FFB800]/60 font-mono text-lg tracking-wider">
          {appUrl}
        </p>
      )}

      {/* Instructions */}
      <div className="flex gap-10 text-center mt-2">
        <div className="flex flex-col items-center gap-2">
          <span className="text-3xl">📱</span>
          <p className="text-white/40 text-sm font-mono">Android</p>
          <p className="text-white/60 text-xs max-w-[120px]">Scan &amp; tap &ldquo;Add to Home Screen&rdquo;</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="text-3xl">🍎</span>
          <p className="text-white/40 text-sm font-mono">iPhone</p>
          <p className="text-white/60 text-xs max-w-[120px]">Scan, tap Share → &ldquo;Add to Home Screen&rdquo;</p>
        </div>
      </div>
    </div>
  );
}
