'use client';

import Link from 'next/link';

interface ProjectButtonProps {
  text: string;
  href: string;
  className?: string;
  isWhite?: boolean;
}

export default function ProjectButton({ text, href, className = "", isWhite = false }: ProjectButtonProps) {
  return (
    <Link href={href} className={`get-in-touch-ref-btn group ${isWhite ? 'is-white-theme' : ''} ${className}`}>
      <span className="text-sm font-semibold uppercase tracking-[0.05em]">{text}</span>
      <div className="btn-arrow-circle-minimal">
        <svg 
          width="14" 
          height="14" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M5 12H19M19 12L12 5M19 12L12 19" />
        </svg>
      </div>
    </Link>
  );
}
