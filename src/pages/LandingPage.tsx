import type { MouseEvent } from 'react';
import {
  LandingNavbar,
  LandingHero,
  LandingProblemSection,
  LandingHowItWorks,
  LandingCategories,
  LandingCommunities,
  LandingImpact,
  LandingMoreWays,
  LandingPhilosophy,
  LandingCta,
  LandingFooter,
} from '../components/landing';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface LandingPageProps {
  onEnterApp?: () => void;
}

export function LandingPage({ onEnterApp }: LandingPageProps) {
  useScrollReveal();

  const handlePageClick = (event: MouseEvent<HTMLDivElement>) => {
    if (!onEnterApp) return;
    const anchor = (event.target as HTMLElement).closest('a[href="#join"]');
    if (anchor) {
      event.preventDefault();
      onEnterApp();
    }
  };

  return (
    <div
      className="landing-page"
      data-document-role="page"
      data-label="Main"
      onClick={handlePageClick}
    >
      <LandingNavbar />
      <LandingHero />
      <LandingProblemSection />
      <LandingHowItWorks />
      <LandingCategories />
      <LandingCommunities />
      <LandingImpact />
      <LandingMoreWays />
      <LandingPhilosophy />
      <LandingCta />
      <LandingFooter />
    </div>
  );
}
