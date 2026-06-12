import React from 'react';
import HeaderHero from '../components/HeaderHero';
import FeaturesVideo from '../components/FeaturesVideo';
import ThemeToggle from '../components/ThemeToggle';
import DetailedBenefits from './../components/DetailedBenefits';
import WaveTop from '../components/WaveTop';
import WaveBottom from '../components/WaveBottom';
import Specification from '@/components/Specification';
import CheckoutForm from './../components/CheckoutForm';
import Footer from './../components/Footer';
export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 selection:bg-[#273c5c] selection:text-white">

      <ThemeToggle />

      <HeaderHero />
      {/* <WaveBottom/> */}
      <FeaturesVideo />
      {/* <WaveBottom/> */}
      {/* <WaveTop /> */}
      <DetailedBenefits/>
      {/* <WaveTop /> */}
      <Specification/>
      <CheckoutForm/>
      <Footer/>
    </main>
  );
}