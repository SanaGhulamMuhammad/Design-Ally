import React from 'react';
import Hero from '../components/home/Hero';
import AgencyIntro from '../components/home/AgencyIntro';
import ExpertiseReveal from '../components/home/ExpertiseReveal';
import FeaturedWorks from '../components/home/FeaturedWorks';
import Journal from '../components/home/Journal';
import PortfolioGrid from '../components/home/PortfolioGrid';
import Capabilities from '../components/home/Capabilities';


export default function HomePage() {
  return (
    <main>
      <section className="panel"><Hero /></section>
      <section className="panel"><AgencyIntro /></section>
      <section className="panel"><ExpertiseReveal /></section>
      <FeaturedWorks />
      <section className="panel"><Journal /></section>
      <PortfolioGrid />
      <section className="panel"><Capabilities /></section>
    
    </main>
  );
}