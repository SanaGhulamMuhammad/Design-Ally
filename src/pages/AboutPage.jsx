import React from 'react';
import WelcomeSection from '../components/about/WelcomeSection';
import AboutIntroSection from '../components/about/AboutIntroSection';
import ExpertiseSection from '../components/about/ExpertiseSection';
import CoreValues from '../components/about/CoreValues';

export default function AboutPage() {
  return (
    <main>
      <WelcomeSection />
      <AboutIntroSection />
        <ExpertiseSection />
      <CoreValues />
    </main>
  );
}