'use client';

import { useState, useRef, useEffect } from 'react';
import { useParams, useRouter, usePathname } from 'next/navigation';

export default function TopBar() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { locale } = useParams();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLangChange = (newLocale: string) => {
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPath);
    setIsOpen(false);
  };

  return (
    <div className="top-bar">
      <div className="top-bar-content">
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lang-switcher"
            aria-expanded={isOpen}
          >
            <img 
              src={locale === 'en' ? "/images/flag_usa.webp" : "/images/flag_korea.jpg"}
              alt={locale === 'en' ? "USA" : "Korea"}
              width={18} 
              height={12} 
              className="object-contain"
            />
            <span className="uppercase text-[11px] font-bold tracking-[0.1em]">
              {locale === 'en' ? 'USA' : 'KOREA'}
            </span>
            <svg 
              width="10" 
              height="6" 
              viewBox="0 0 10 6" 
              fill="none" 
              className={`arrow-icon ${isOpen ? 'is-open' : ''}`}
            >
              <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {isOpen && (
            <div className="dropdown-menu">
              {/* Only show the alternative option */}
              {locale === 'en' ? (
                <button 
                  onClick={() => handleLangChange('ko')}
                  className="dropdown-item"
                >
                  <img src="/images/flag_korea.jpg" alt="Korea" width={16} height={11} className="object-contain" />
                  <span>KOREA</span>
                </button>
              ) : (
                <button 
                  onClick={() => handleLangChange('en')}
                  className="dropdown-item"
                >
                  <img src="/images/flag_usa.webp" alt="USA" width={16} height={11} className="object-contain" />
                  <span>USA</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
