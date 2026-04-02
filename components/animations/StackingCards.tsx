'use client';

import { ReactNode, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

export default function StackingCards({ children, className }: { children: ReactNode; className?: string }) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cards = container.current?.querySelectorAll('.card');
    if (cards && cards.length > 0) {
      cards.forEach((card, index) => {
        if (index === 0) return; // Skip first card pinning

        gsap.to(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 50%', // Pin when card hits middle of screen
            end: 'bottom 50%',
            pin: true,
            pinSpacing: false,
            scrub: true,
          },
          scale: 1 - (index * 0.05), // Subtle background scaling
          opacity: 1,
        });
      });
    }
  }, { scope: container });

  return (
    <div ref={container} className={className}>
      {children}
    </div>
  );
}
