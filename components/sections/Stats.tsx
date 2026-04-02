'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const STATS_DATA = [
  { id: 'brands_launched', key: 'stats_brands_launched', value: 225, suffix: '+' },
  { id: 'sales', key: 'stats_sales', value: 300, prefix: '$', suffix: 'M' },
  { id: 'represented', key: 'stats_represented', value: 100, suffix: '+' }
];

export default function Stats() {
  const t = useTranslations('Index');
  const sectionRef = useRef<HTMLDivElement>(null);
  const numbersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Counter Animation
    STATS_DATA.forEach((stat, index) => {
      const el = numbersRef.current[index];
      if (!el) return;

      gsap.fromTo(el, 
        { innerText: 0 },
        {
          innerText: stat.value,
          duration: 2,
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          ease: 'power2.out'
        }
      );
    });

    // Parallax Animation
    gsap.fromTo('.stats-container', 
      { y: 150, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.stats-root',
          start: 'top 95%',
          end: 'top 40%',
          scrub: 1
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="stats-root">
      <div className="stats-container">
        {STATS_DATA.map((stat, index) => (
          <div key={stat.id} className="stat-item">
            <div className="stat-number">
              {stat.prefix}
              <span ref={(el) => { if (el) numbersRef.current[index] = el; }}>0</span>
              {stat.suffix}
            </div>
            <p className="stat-text">
              {t(stat.key)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
