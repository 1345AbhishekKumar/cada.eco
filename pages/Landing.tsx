import React from 'react';
import Hero from '../components/Hero';
import StatsArc from '../components/StatsArc';
import Features from '../components/Features';
import Partners from '../components/Partners';

const Landing: React.FC = () => {
  return (
    <>
      <Hero />
      <StatsArc />
      <Features />
      <Partners />
    </>
  );
};

export default Landing;
