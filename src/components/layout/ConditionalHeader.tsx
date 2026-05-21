'use client';

import { usePathname } from 'next/navigation';
import Image from 'next/image';

export default function ConditionalHeader() {
  const pathname = usePathname();
  if (pathname.startsWith('/led')) return null;

  return (
    <div className="max-w-lg mx-auto">
      <Image
        src="/header.png"
        alt="Web3 Builders' Summit 2026"
        width={800}
        height={400}
        className="w-full h-auto"
        priority
      />
    </div>
  );
}
