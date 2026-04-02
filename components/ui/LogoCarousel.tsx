'use client';

interface BrandLogo {
  name: string;
  isBold?: boolean;
}

const DEFAULT_LOGOS: BrandLogo[] = [
  { name: 'UNGBOON EDITOR' },
  { name: 'unleashia', isBold: true },
  { name: 'LADOR' },
  { name: 'lilyeve' },
  { name: 'mixsoon' },
  { name: 'narka' },
  { name: 'COS RX' },
  { name: 'Healing Bird' },
  { name: "I'm from" },
];

export default function LogoCarousel({ items = DEFAULT_LOGOS, className = "" }: { items?: BrandLogo[], className?: string }) {
  return (
    <div className={`hero-carousel-root ${className}`}>
      <div className="carousel-track">
        {/* First set of logos */}
        {items.map((logo, index) => (
          <span 
            key={`logo-primary-${index}`} 
            className={`logo-ref black ${logo.isBold ? 'font-bold' : ''}`}
          >
            {logo.name}
          </span>
        ))}
        
        {/* Duplicate set for seamless looping */}
        {items.map((logo, index) => (
          <span 
            key={`logo-duplicate-${index}`} 
            className={`logo-ref black ${logo.isBold ? 'font-bold' : ''}`}
          >
            {logo.name}
          </span>
        ))}
      </div>
    </div>
  );
}
