'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslations } from 'next-intl';
import ProjectButton from '@/components/ui/ProjectButton';

gsap.registerPlugin(ScrollTrigger);

export default function BrandBuilders() {
  const t = useTranslations('Index');
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Premium Pinning Protocol
    const pin = gsap.to(sectionRef.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=100%', // Sticks until next section fully enters
        pin: true,
        pinSpacing: false,
        id: 'brand-pin'
      }
    });

    return () => {
      pin.scrollTrigger?.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} className="brand-builders-root">
      {/* Left Column - Messaging */}
      <div className="brand-builders-left">
        <div className="brand-builders-content">
          <h2 className="hero-headline">
            {t('brand_builders_title').split(' ').map((word, idx) => (
              <span key={idx}>
                {word}
                {idx === 2 ? <br /> : ' '}
              </span>
            ))}
          </h2>
          
          <p className="hero-subtext">
            {t('brand_builders_text')}
          </p>

          <ProjectButton 
            text={t('launch_with_us')} 
            href="#launch" 
            isWhite
          />
        </div>
      </div>

      {/* Right Column - Pink Grid Texture & Transparent Video */}
      <div className="brand-builders-right">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="brand-builders-video"
        >
          <source src="/images/elements%20in%20alpha%20(1).webm" type="video/webm" />
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  );
}
