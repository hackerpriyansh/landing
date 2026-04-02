'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import ProjectButton from '@/components/ui/ProjectButton';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { locale } = useParams();
  const t = useTranslations('Common');
  const tIndex = useTranslations('Index');

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 40,
      onUpdate: (self) => {
        setIsSticky(self.scroll() > 40);
      }
    });

    if (isMenuOpen) {
      document.documentElement.classList.add('menu-open');
    } else {
      document.documentElement.classList.remove('menu-open');
    }

    return () => {
      st.kill();
      document.documentElement.classList.remove('menu-open');
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className={`main-header ${isSticky ? 'is-pinned' : ''}`}>
        <div className="header-container font-sans">
          {/* Left Nav - Desktop Only */}
          <nav className="header-nav left desktop-only">
            <Link href={`/${locale}/about`}>{t('nav_about')}</Link>
            <Link href={`/${locale}/global-report`}>{t('nav_report')}</Link>
          </nav>
          
          <div className="header-logo">
            <Link href={`/${locale}`}>
              <Image 
                src="/images/Landing_Logo_Black.webp" 
                alt="Logo" 
                width={160} 
                height={50} 
                className="h-10 w-auto object-contain transition-all duration-300"
                priority
              />
            </Link>
          </div>

          {/* Right Nav - Desktop Only */}
          <nav className="header-nav right desktop-only">
            <Link href={`/${locale}/press`}>{t('nav_press')}</Link>
            <Link href={`/${locale}/contact`}>{t('nav_contact')}</Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className={`mobile-menu-toggle ${isMenuOpen ? 'is-active' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* Luxury Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${isMenuOpen ? 'is-visible' : ''}`}>
        {/* Top Header Row of Menu */}
        <div className="menu-top-bar">
          <button className="mobile-menu-close-left" onClick={() => setIsMenuOpen(false)}>
            <span></span>
            <span></span>
          </button>
          
          <div className="menu-logo-center">
            <Image src="/images/Landing_Logo_Black.webp" alt="landing" width={100} height={30} className="invert brightness-200" />
          </div>

          <div className="menu-lang-right desktop-only">
             {/* This will be handled by the TopBar if visible, but we can add a placeholder icon for perfection */}
             <span className="opacity-0">USA</span>
          </div>
        </div>

        {/* Dynamic Navigation Content */}
        <nav className="mobile-nav-content-luxury">
          <Link href={`/${locale}/about`} onClick={() => setIsMenuOpen(false)}>About Us</Link>
          <Link href={`/${locale}/global-report`} onClick={() => setIsMenuOpen(false)}>Global Report</Link>
          <Link href={`/${locale}/press`} onClick={() => setIsMenuOpen(false)}>Press</Link>
          <Link href={`/${locale}/contact`} onClick={() => setIsMenuOpen(false)}>Contact Us</Link>
        </nav>
      </div>
    </>
  );
}
