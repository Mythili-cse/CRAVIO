import React from 'react';
import { CinematicHero } from '../components/hero/CinematicHero';
import { CravingCategories } from '../components/discovery/CravingCategories';
import { TrendingDishes } from '../components/discovery/TrendingDishes';
import { RestaurantGrid } from '../components/discovery/RestaurantGrid';
import { OccasionSection } from '../components/discovery/OccasionSection';
import { SmartDiscoveryWidget } from '../components/discovery/SmartDiscoveryWidget';
import { HeroTransition } from '../components/hero/HeroTransition';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full">
      {/* SECTION 1: Cinematic Hero */}
      <CinematicHero onNavigate={onNavigate} />

      {/* Hero Scroll Scale Transition */}
      <HeroTransition>
        {/* SECTION 2: What Are You Craving? */}
        <CravingCategories onNavigate={onNavigate} />

        {/* SECTION 3: Trending Dishes */}
        <TrendingDishes onNavigate={onNavigate} />

        {/* SECTION 4: Places Worth Discovering */}
        <RestaurantGrid onNavigate={onNavigate} />

        {/* SECTION 5: Where are you eating today? */}
        <OccasionSection onNavigate={onNavigate} />

        {/* SECTION 6: Smart Discovery AI Engine */}
        <SmartDiscoveryWidget onNavigate={onNavigate} />
      </HeroTransition>
    </div>
  );
};
