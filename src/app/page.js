import React from 'react';
import {
  HeroSection,
  ProductVideoSection,
  BenefitsSection,
  ProductSpecificationSection,
  CheckoutSection,
  SiteFooter,
  ThemeToggleButton,
} from '@/components';

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 selection:bg-[#273c5c] selection:text-white">

      <ThemeToggleButton />

      <HeroSection />
      <ProductVideoSection />
      <BenefitsSection />
      <ProductSpecificationSection />
      <CheckoutSection />
      <SiteFooter />
    </main>
  );
}