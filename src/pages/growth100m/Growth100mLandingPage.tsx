import React, { useEffect } from 'react';
import { Growth100mNavbar } from '../../components/growth100m/Growth100mNavbar';
import { Growth100mHero } from '../../components/growth100m/Growth100mHero';
import { CaseStudiesRail100M } from '../../components/growth100m/CaseStudiesRail100M';
import { AiSlopSection100M } from '../../components/growth100m/AiSlopSection100M';
import { MethodologySection100M } from '../../components/growth100m/MethodologySection100M';
import { FounderOSSection100M } from '../../components/growth100m/FounderOSSection100M';
import { TestimonialsSection100M } from '../../components/growth100m/TestimonialsSection100M';
import { PricingSection100M } from '../../components/growth100m/PricingSection100M';
import { FAQSection100M, FinalCTA100M } from '../../components/growth100m/FAQAndFinalCTA100M';
import { Growth100mFooter } from '../../components/growth100m/Growth100mFooter';

export const Growth100mLandingPage: React.FC = () => {
  useEffect(() => {
    document.title = '$100M LinkedIn Growth & Founder OS | ACQSA AI';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#f7f6fb] text-[#020915] font-editorial-sans flex flex-col selection:bg-[#685bff]/20 selection:text-[#3e3799]">
      <Growth100mNavbar transparentOverHero />
      <main className="flex-1">
        <Growth100mHero />
        <CaseStudiesRail100M />
        <AiSlopSection100M />
        <MethodologySection100M />
        <FounderOSSection100M />
        <TestimonialsSection100M />
        <PricingSection100M />
        <FAQSection100M />
        <FinalCTA100M />
      </main>
      <Growth100mFooter />
    </div>
  );
};
