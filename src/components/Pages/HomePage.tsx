import React from 'react';
import Hero from '../HomePage/Hero';
import FeaturedTreks from '../HomePage/FeaturedTreks';
import Stats from '../HomePage/Stats';
import Testimonials from '../HomePage/Testimonials';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <FeaturedTreks />
      <Stats />
      <Testimonials />
    </div>
  );
};

export default HomePage;