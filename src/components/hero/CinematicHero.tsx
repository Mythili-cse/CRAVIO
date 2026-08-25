import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Compass, Store, ChevronDown, Sparkles } from 'lucide-react';
import { useCravioStore } from '../../store/useCravioStore';

interface CinematicHeroProps {
  onNavigate: (path: string) => void;
}

export const CinematicHero: React.FC<CinematicHeroProps> = ({ onNavigate }) => {
  const [searchInput, setSearchInput] = useState('');
  const setSearchQuery = useCravioStore(s => s.setSearchQuery);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchQuery(searchInput);
      onNavigate('/discover');
    }
  };

  const quickPills = [
    'Spicy',
    'Cheesy',
    'Sweet',
    'Healthy',
    'Comfort Food',
  ];

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-cravio-darkBg text-white">
      {/* Immersive Fullscreen Background Hero Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover object-center md:object-center transition-opacity duration-1000"
          poster="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1920&q=80"
        >
          <source src="/videos/cravio-food-hero.mp4" type="video/mp4" />
          <source src="https://assets.mixkit.co/videos/preview/mixkit-chef-cooking-food-in-a-pan-43407-large.mp4" type="video/mp4" />
        </video>

        {/* Balanced Dark Cinematic Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-cravio-darkBg via-black/40 to-black/60 pointer-events-none" />
        <div className="absolute inset-0 bg-black/20 pointer-events-none" />
      </div>

      {/* Top Spacer for Translucent Navbar */}
      <div className="pt-24 sm:pt-28 md:pt-32" />

      {/* Hero Content Layer */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6 sm:space-y-8 py-8 sm:py-12 my-auto">
        
        {/* Brand Tagline Pill */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em]"
        >
          <Sparkles className="w-3.5 h-3.5 text-cravio-accent animate-pulse" />
          <span>The Premium Food Marketplace</span>
        </motion.div>

        {/* Brand Title & Tagline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="space-y-2 sm:space-y-3"
        >
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight uppercase text-white drop-shadow-xl">
            CRAVIO
          </h1>
          <p className="font-serif text-2xl sm:text-4xl italic text-amber-200 tracking-wide drop-shadow-md">
            “DISCOVER YOUR CRAVING.”
          </p>
        </motion.div>

        {/* Editorial Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-cravio-cream/90 font-light leading-relaxed drop-shadow"
        >
          “From spontaneous cravings to unforgettable meals, discover the dishes and restaurants worth going to.”
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2"
        >
          <button
            onClick={() => onNavigate('/discover')}
            className="w-full sm:w-auto px-8 py-3.5 sm:py-4 rounded-full bg-cravio-accent hover:bg-cravio-accentHover text-white font-bold text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center gap-2.5 shadow-glow hover:scale-105 active:scale-95 transition-all"
          >
            <Compass className="w-4 h-4" />
            <span>Explore Food</span>
          </button>

          <button
            onClick={() => onNavigate('/restaurants')}
            className="w-full sm:w-auto px-8 py-3.5 sm:py-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold text-xs sm:text-sm tracking-wider uppercase border border-white/20 flex items-center justify-center gap-2.5 hover:scale-105 active:scale-95 transition-all"
          >
            <Store className="w-4 h-4 text-amber-300" />
            <span>Discover Restaurants</span>
          </button>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl mx-auto pt-4 sm:pt-6"
        >
          <form onSubmit={handleSearchSubmit} className="relative group">
            <div className="relative flex items-center bg-cravio-darkBg/80 backdrop-blur-xl border border-white/25 rounded-full p-2 shadow-2xl focus-within:border-cravio-accent transition-all">
              <Search className="w-5 h-5 text-cravio-mutedLight ml-3 sm:ml-4 shrink-0" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="What are you craving today?"
                className="w-full bg-transparent px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-white placeholder-cravio-mutedLight focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-cravio-accent hover:bg-cravio-accentHover text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-md shrink-0"
              >
                Search
              </button>
            </div>
          </form>

          {/* Quick Craving Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs text-cravio-mutedLight">
            <span className="text-amber-300/90 font-medium text-[11px] sm:text-xs">Quick Cravings:</span>
            {quickPills.map((pill) => (
              <button
                key={pill}
                onClick={() => {
                  setSearchQuery(pill);
                  onNavigate(`/discover?craving=${pill.toLowerCase().replace(/\s+/g, '')}`);
                }}
                className="px-3 py-1 rounded-full bg-white/10 hover:bg-cravio-accent hover:text-white transition-all text-[11px] font-medium border border-white/15 backdrop-blur-sm"
              >
                {pill}
              </button>
            ))}
          </div>
        </motion.div>

      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 py-4 sm:py-6 text-center flex flex-col items-center space-y-2">
        <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] font-semibold text-amber-200/80">
          SCROLL TO DISCOVER
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 text-white"
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </div>
    </section>
  );
};
