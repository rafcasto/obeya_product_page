'use client';

import { useEffect } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import RecognizeYourself from '@/components/RecognizeYourself';
import AhaMoment from '@/components/AhaMoment';
import HowWeDeliver from '@/components/HowWeDeliver';
import SocialProof from '@/components/SocialProof';
import AlternativesComparison from '@/components/AlternativesComparison';
import BarriersAndRisks from '@/components/BarriersAndRisks';
import LeadMagnet from '@/components/LeadMagnet';
import FAQ from '@/components/FAQ';
import TeamAndTrust from '@/components/TeamAndTrust';
import FinalCTA from '@/components/FinalCTA';
import { trackSectionView } from '@/utils/analytics';

export default function Home() {
  useEffect(() => {
    // Track initial section views
    trackSectionView('hero', 1, 100);
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <RecognizeYourself />
        <AhaMoment />
        <HowWeDeliver />
        <SocialProof />
        <AlternativesComparison />
        <BarriersAndRisks />
        <LeadMagnet />
        <FAQ />
        <TeamAndTrust />
        <FinalCTA />
      </main>
    </div>
  );
}
