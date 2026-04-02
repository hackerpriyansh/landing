import { useTranslations } from 'next-intl';
import Hero from "@/components/sections/Hero";
import BrandBuilders from '@/components/sections/BrandBuilders';
import Stats from '@/components/sections/Stats';
import Expertise from '@/components/sections/Expertise';
import SmoothScroll from '@/components/layout/SmoothScroll';

export default function Home() {
  const t = useTranslations('Index');

  return (
    <SmoothScroll>
      <main className="flex flex-col">
        <Hero />
        <BrandBuilders />
        <Stats />
        <Expertise />
      </main>
    </SmoothScroll>
  );
}
