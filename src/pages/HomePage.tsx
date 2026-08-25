import React from 'react';
import { CinematicHero } from '../components/hero/CinematicHero';
import { AiCravingSearch } from '../components/discovery/AiCravingSearch';
import { CravingCategories } from '../components/discovery/CravingCategories';
import { TrendingDishes } from '../components/discovery/TrendingDishes';
import { HiddenGems } from '../components/discovery/HiddenGems';
import { RestaurantGrid } from '../components/discovery/RestaurantGrid';
import { OccasionSection } from '../components/discovery/OccasionSection';
import { SmartDiscoveryWidget } from '../components/discovery/SmartDiscoveryWidget';
import { HeroTransition } from '../components/hero/HeroTransition';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full bg-cravio-darkBg">
      {/* SECTION 1: Cinematic Cooking Video Hero */}
      <CinematicHero onNavigate={onNavigate} />

      {/* Hero Scroll Scale Transition */}
      <HeroTransition>
        {/* SECTION 2: AI Natural Language Craving Engine */}
        <AiCravingSearch onNavigate={onNavigate} />

        {/* SECTION 3: Craving Categories */}
        <CravingCategories onNavigate={onNavigate} />

        {/* SECTION 4: Trending Dishes */}
        <TrendingDishes onNavigate={onNavigate} />

        {/* SECTION 5: Hidden Gems & Artisanal Kitchens */}
        <HiddenGems onNavigate={onNavigate} />

        {/* SECTION 6: Places Worth Discovering */}
        <RestaurantGrid onNavigate={onNavigate} />

        {/* SECTION 7: Where are you eating today? */}
        <OccasionSection onNavigate={onNavigate} />

        {/* SECTION 8: Smart AI Match Wizard */}
        <SmartDiscoveryWidget onNavigate={onNavigate} />
      </HeroTransition>
    </div>
  );
};
