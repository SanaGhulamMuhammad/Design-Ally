import React from 'react';
import ExpertiseIntro from '../components/expertise/ExpertiseIntro';
import ExpertiseDetails from '../components/expertise/ExpertiseDetails';
import ExpertiseWorkflow from '../components/expertise/ExpertiseWorkflow';

export default function ExpertisePage() {
  return (
    <main>
      <ExpertiseIntro />
      <ExpertiseDetails />
      <ExpertiseWorkflow/>
      
      {/* Yahan baad mein aur sections add karte rahenge */}
    </main>
  );
}