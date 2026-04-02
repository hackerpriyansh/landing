'use client';

import { ReactNode, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

export default function TextReveal({ children, className }: { children: ReactNode; className?: string }) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const chars = container.current?.querySelectorAll('.char');
    if (chars && chars.length > 0) {
      gsap.from(chars, {
        scrollTrigger: {
          trigger: container.current,
          start: 'top 80%',
          end: 'top 20%',
          scrub: true,
        },
        opacity: 0.2,
        stagger: 0.1,
        ease: 'none',
      });
    }
  }, { scope: container });

  return (
    <div ref={container} className={className}>
      {children}
    </div>
  );
}
