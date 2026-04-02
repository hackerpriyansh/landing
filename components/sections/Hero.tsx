'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { useTranslations } from 'next-intl';
import LogoCarousel from '@/components/ui/LogoCarousel';
import ProjectButton from '@/components/ui/ProjectButton';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
  const t = useTranslations('Index');
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Premium Pinning Protocol
    const pin = gsap.to(sectionRef.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=100%',
        pin: true,
        pinSpacing: false,
        id: 'hero-pin'
      }
    });

    return () => {
      pin.scrollTrigger?.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} className="hero-root">
      {/* Background Video Layer - Absolute to keep it within the Hero only */}
      <div className="hero-video-container">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="hero-video-element"
          style={{ 
            width: '100vw', 
            height: '100vh', 
            objectFit: 'cover'
          }}
        >
          <source src="https://coral-goshawk-769205.hostingersite.com/wp-content/uploads/2026/01/pattern-texture_12_30_25-R01.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Hero Content Overlay - Black text as per reference */}
      <div className="hero-content-wrapper">
        <div className="hero-inner-container">
          <h1 className="hero-headline">
            {t('hero_title').split(' ').map((word, idx) => (
              <span key={idx}>{word}{idx === 2 ? <br /> : ' '}</span>
            ))}
          </h1>
          
          <p className="hero-subtext">
            {t('hero_subtitle')}
          </p>

          <ProjectButton 
            text={t('get_in_touch')} 
            href="#contact" 
          />
        </div>
      </div>

      {/* Infinite Logo Carousel - Now a reusable component */}
      <LogoCarousel />
    </section>
  );
}
