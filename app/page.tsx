// app/page.tsx

import Hero from '@/components/Hero';
import ProductGrid from '@/components/ProductGrid';
import EggnerSection from '@/components/EggnerSection';
import SubscribeForm from '@/components/SubscribeForm';
import FAQ from '@/components/FAQ';

export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductGrid />
      <EggnerSection />
      <FAQ />
      <SubscribeForm />
    </>
  );
}