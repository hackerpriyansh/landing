'use client';

import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import ProjectButton from '@/components/ui/ProjectButton';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const EXPERTISE_DATA = [
  { id: '01', title: 'sales', key: 'expertise_sales_text' },
  { id: '02', title: 'storytelling', key: 'expertise_storytelling_text' },
  { id: '03', title: 'strategy', key: 'expertise_strategy_text' }
];

export default function Expertise() {
  const t = useTranslations('Index');
  const params = useParams();
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !leftRef.current) return;

    const rightCol = sectionRef.current.querySelector('.expertise-right') as HTMLElement;
    if (!rightCol) return;

    // The Master Pin and Scroll Sequence
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: () => `+=${rightCol.offsetHeight}`, // Increased duration for full reveal
      pin: true,
      pinSpacing: true, 
      scrub: 1,
      invalidateOnRefresh: true,
      id: 'expertise-st',
      onUpdate: (self) => {
        // Map progress to the scrollable distance
        // We want the last card to be visible, so we scroll until 
        // the bottom of the content hits the bottom of the screen
        const scrollDist = rightCol.offsetHeight - window.innerHeight;
        gsap.set(rightCol, {
          y: -scrollDist * self.progress,
        });
      }
    });

    // Refresh after layout is stable
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 1000);

    return () => {
      st.kill();
      clearTimeout(timer);
    };
  }, []);

  return (
    <section ref={sectionRef} className="expertise-root">
      {/* Background Image/Video Overlay Layer */}
      <div className="expertise-bg-overlay"></div>
      
      <div ref={leftRef} className="expertise-left">
        <div className="expertise-sticky-content">
          <h2 className="hero-headline is-white-theme">
            {t('expertise_title')}
          </h2>
          <ProjectButton 
            text={t('get_in_touch')} 
            href={`/${params.locale}/contact`}
            isWhite={true}
          />
        </div>
      </div>

      <div className="expertise-right">
        {EXPERTISE_DATA.map((item) => (
          <div key={item.id} className="expertise-card">
            <span className="expertise-card-number">{item.id}</span>
            <h3 className="expertise-card-title">{t(item.title)}</h3>
            <p className="expertise-card-description">{t(item.key)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
