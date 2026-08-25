import React, { useState, useEffect } from 'react';
import { DISHES, CRAVING_CATEGORIES } from '../data/mockData';
import { Dish } from '../types';
import { useCravioStore } from '../store/useCravioStore';
import { RatingBadge } from '../components/common/RatingBadge';
import { DietaryBadge } from '../components/common/DietaryBadge';
import { Search, Filter, Heart, Plus, Clock, Compass, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface DiscoverPageProps {
  onNavigate: (path: string) => void;
  urlCraving?: string | null;
  urlOccasion?: string | null;
}

export const DiscoverPage: React.FC<DiscoverPageProps> = ({ onNavigate, urlCraving, urlOccasion }) => {
  const openDishModal = useCravioStore(s => s.openDishModal);
  const addToCart = useCravioStore(s => s.addToCart);
  const favoriteDishIds = useCravioStore(s => s.favoriteDishIds);
  const toggleFavoriteDish = useCravioStore(s => s.toggleFavoriteDish);
  const globalSearchQuery = useCravioStore(s => s.searchQuery);

  const [searchTerm, setSearchTerm] = useState(globalSearchQuery || '');
  const [selectedCraving, setSelectedCraving] = useState<string | null>(urlCraving || null);
  const [selectedCuisine, setSelectedCuisine] = useState<string>('All');
  const [dietFilter, setDietFilter] = useState<'All' | 'Veg' | 'NonVeg'>('All');
  const [sortBy, setSortBy] = useState<'recommended' | 'rating' | 'priceAsc' | 'priceDesc'>('recommended');

  useEffect(() => {
    if (urlCraving) setSelectedCraving(urlCraving);
  }, [urlCraving]);

  const cuisinesList = ['All', 'Modern Indian', 'Italian', 'Asian', 'Japanese', 'South Indian', 'Healthy', 'French', 'Mexican'];

  let filteredDishes = DISHES.filter(dish => {
    // Search filter
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchName = dish.name.toLowerCase().includes(q);
      const matchCuisine = dish.cuisine.toLowerCase().includes(q);
      const matchRest = dish.restaurantName.toLowerCase().includes(q);
      if (!matchName && !matchCuisine && !matchRest) return false;
    }

    // Craving filter
    if (selectedCraving) {
      const crvCat = CRAVING_CATEGORIES.find(c => c.id === selectedCraving);
      if (crvCat) {
        const hasTag = dish.cravingTags.some(t => t.toLowerCase() === crvCat.name.toLowerCase() || t.toLowerCase() === selectedCraving.toLowerCase());
        if (!hasTag) return false;
      }
    }

    // Cuisine filter
    if (selectedCuisine !== 'All' && dish.cuisine !== selectedCuisine) {
      return false;
    }

    // Diet filter
    if (dietFilter === 'Veg' && !dish.isVegetarian) return false;
    if (dietFilter === 'NonVeg' && dish.isVegetarian) return false;

    return true;
  });

  // Sorting
  if (sortBy === 'rating') {
    filteredDishes.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'priceAsc') {
    filteredDishes.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'priceDesc') {
    filteredDishes.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="pt-28 pb-24 bg-cravio-bg text-cravio-charcoal min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-10 text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cravio-accent/10 text-cravio-accent text-xs font-semibold uppercase tracking-widest border border-cravio-accent/20">
            <Compass className="w-4 h-4" />
            <span>Food Marketplace</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-cravio-charcoal">
            Find Your Next Favorite Dish.
          </h1>

          <p className="text-sm text-cravio-muted font-light leading-relaxed">
            Explore handcrafted culinary dishes from top regional kitchens, sorted by your exact craving.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-cravio-card rounded-3xl p-4 sm:p-6 border border-cravio-border shadow-cravio mb-10 space-y-4">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="w-5 h-5 text-cravio-muted absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by dish name, ingredient, or cuisine..."
                className="w-full bg-cravio-bg border border-cravio-border rounded-full pl-12 pr-4 py-3 text-sm text-cravio-charcoal placeholder-cravio-muted focus:outline-none focus:border-cravio-accent"
              />
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-cravio-bg border border-cravio-border rounded-full px-4 py-3 text-xs font-semibold text-cravio-charcoal focus:outline-none focus:border-cravio-accent cursor-pointer"
              >
                <option value="recommended">Sort: Recommended</option>
                <option value="rating">Sort: Top Rated</option>
                <option value="priceAsc">Price: Low to High</option>
                <option value="priceDesc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Craving Filter Chips */}
          <div className="pt-2 border-t border-cravio-border/60 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            <span className="text-xs text-cravio-muted font-medium shrink-0">Craving:</span>
            <button
              onClick={() => setSelectedCraving(null)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all shrink-0 ${
                selectedCraving === null ? 'bg-cravio-charcoal text-white' : 'bg-cravio-cream text-cravio-charcoal hover:bg-cravio-border'
              }`}
            >
              All Cravings
            </button>
            {CRAVING_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCraving(cat.id === selectedCraving ? null : cat.id)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all shrink-0 flex items-center gap-1 ${
                  selectedCraving === cat.id ? 'bg-cravio-accent text-white' : 'bg-cravio-cream text-cravio-charcoal hover:bg-cravio-border'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>

          {/* Cuisine & Diet Filter Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs pt-1">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              <span className="text-cravio-muted font-medium shrink-0">Cuisine:</span>
              {cuisinesList.map(c => (
                <button
                  key={c}
                  onClick={() => setSelectedCuisine(c)}
                  className={`px-2.5 py-1 rounded-lg transition-all shrink-0 ${
                    selectedCuisine === c ? 'bg-amber-500/20 text-cravio-accent font-bold border border-cravio-accent/40' : 'text-cravio-muted hover:text-cravio-charcoal'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Diet Toggle */}
            <div className="flex items-center gap-1 bg-cravio-bg border border-cravio-border rounded-full p-1">
              <button
                onClick={() => setDietFilter('All')}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                  dietFilter === 'All' ? 'bg-cravio-charcoal text-white' : 'text-cravio-muted'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setDietFilter('Veg')}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                  dietFilter === 'Veg' ? 'bg-emerald-600 text-white' : 'text-cravio-muted'
                }`}
              >
                Veg Only
              </button>
              <button
                onClick={() => setDietFilter('NonVeg')}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                  dietFilter === 'NonVeg' ? 'bg-amber-700 text-white' : 'text-cravio-muted'
                }`}
              >
                Non-Veg
              </button>
            </div>
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between mb-6 text-xs text-cravio-muted font-medium">
          <span>Showing {filteredDishes.length} gourmet dishes</span>
          {(selectedCraving || selectedCuisine !== 'All' || searchTerm || dietFilter !== 'All') && (
            <button
              onClick={() => {
                setSelectedCraving(null);
                setSelectedCuisine('All');
                setSearchTerm('');
                setDietFilter('All');
              }}
              className="text-cravio-accent font-semibold hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Dish Grid */}
        {filteredDishes.length === 0 ? (
          <div className="py-20 text-center space-y-4 bg-cravio-card rounded-3xl border border-cravio-border">
            <Compass className="w-12 h-12 text-cravio-muted mx-auto" />
            <h3 className="font-serif text-xl font-bold">No matching dishes found</h3>
            <p className="text-xs text-cravio-muted max-w-sm mx-auto">
              Try adjusting your search criteria or explore our trending collection.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDishes.map((dish, idx) => {
              const isFav = favoriteDishIds.includes(dish.id);

              return (
                <motion.div
                  key={dish.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="bg-cravio-card rounded-3xl overflow-hidden shadow-cravio hover:shadow-cravio-hover transition-all duration-300 border border-cravio-border/60 flex flex-col group"
                >
                  {/* Image */}
                  <div className="relative h-60 overflow-hidden cursor-pointer" onClick={() => openDishModal(dish)}>
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <DietaryBadge isVegetarian={dish.isVegetarian} isVegan={dish.isVegan} />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavoriteDish(dish.id);
                        }}
                        className="w-9 h-9 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-cravio-charcoal hover:scale-110 active:scale-95 transition-all shadow"
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-cravio-accent text-cravio-accent' : ''}`} />
                      </button>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <RatingBadge rating={dish.rating} reviewsCount={dish.reviewsCount} />
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 text-white text-xs font-medium border border-white/20">
                        <Clock className="w-3.5 h-3.5 text-amber-300" />
                        <span>{dish.preparationTimeMinutes} min</span>
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <span className="text-xs text-cravio-accent font-semibold tracking-wide uppercase">
                        {dish.cuisine}
                      </span>
                      <h3
                        onClick={() => openDishModal(dish)}
                        className="font-serif text-xl font-bold text-cravio-charcoal group-hover:text-cravio-accent transition-colors cursor-pointer line-clamp-1"
                      >
                        {dish.name}
                      </h3>
                      <p className="text-xs text-cravio-muted font-medium">
                        By {dish.restaurantName}
                      </p>
                      <p className="text-xs text-cravio-muted/80 line-clamp-2 leading-relaxed pt-1">
                        {dish.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-cravio-border/60 flex items-center justify-between">
                      <span className="font-serif text-2xl font-bold text-cravio-charcoal">
                        ₹{dish.price}
                      </span>
                      <button
                        onClick={() => addToCart(dish)}
                        className="px-4 py-2.5 rounded-2xl bg-cravio-accent hover:bg-cravio-accentHover text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md transition-transform hover:scale-105"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};
