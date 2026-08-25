import React from 'react';
import { DISHES } from '../../data/mockData';
import { Dish } from '../../types';
import { useCravioStore } from '../../store/useCravioStore';
import { RatingBadge } from '../common/RatingBadge';
import { DietaryBadge } from '../common/DietaryBadge';
import { Heart, Plus, Clock, Flame, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

interface TrendingDishesProps {
  onNavigate: (path: string) => void;
}

export const TrendingDishes: React.FC<TrendingDishesProps> = ({ onNavigate }) => {
  const openDishModal = useCravioStore(s => s.openDishModal);
  const addToCart = useCravioStore(s => s.addToCart);
  const favoriteDishIds = useCravioStore(s => s.favoriteDishIds);
  const toggleFavoriteDish = useCravioStore(s => s.toggleFavoriteDish);

  const trendingList = DISHES.filter(d => d.trending).slice(0, 6);

  return (
    <section className="py-20 bg-cravio-cream/60 border-t border-b border-cravio-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-cravio-accent font-bold mb-1">
              <Flame className="w-4 h-4 fill-cravio-accent text-cravio-accent" />
              <span>Gastronomic Trends</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-cravio-charcoal">
              Trending Right Now
            </h2>
            <p className="text-sm text-cravio-muted font-light mt-1">
              The dishes everyone is talking about across top artisanal kitchens.
            </p>
          </div>

          <button
            onClick={() => onNavigate('/discover')}
            className="px-6 py-2.5 rounded-full border border-cravio-charcoal/20 hover:border-cravio-accent text-cravio-charcoal hover:text-cravio-accent font-medium text-xs tracking-wider uppercase transition-all shrink-0"
          >
            Explore All Dishes ({DISHES.length})
          </button>
        </div>

        {/* Editorial Dish Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {trendingList.map((dish, idx) => {
            const isFav = favoriteDishIds.includes(dish.id);

            return (
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="bg-cravio-card rounded-3xl overflow-hidden shadow-cravio hover:shadow-cravio-hover transition-all duration-300 border border-cravio-border/60 flex flex-col group"
              >
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden cursor-pointer" onClick={() => openDishModal(dish)}>
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                  />

                  {/* Gradient Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <DietaryBadge isVegetarian={dish.isVegetarian} isVegan={dish.isVegan} />

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavoriteDish(dish.id);
                      }}
                      className="w-9 h-9 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-cravio-charcoal hover:scale-110 active:scale-90 transition-all shadow-md"
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-cravio-accent text-cravio-accent' : ''}`} />
                    </button>
                  </div>

                  {/* Rating & Prep Time on Image Bottom */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <RatingBadge rating={dish.rating} reviewsCount={dish.reviewsCount} />

                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-medium border border-white/20">
                      <Clock className="w-3.5 h-3.5 text-amber-300" />
                      <span>{dish.preparationTimeMinutes} min</span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-cravio-accent font-semibold tracking-wide uppercase">
                      <span>{dish.cuisine}</span>
                      <span className="text-cravio-muted font-normal uppercase">{dish.category}</span>
                    </div>

                    <h3
                      onClick={() => openDishModal(dish)}
                      className="font-serif text-xl font-bold text-cravio-charcoal group-hover:text-cravio-accent transition-colors cursor-pointer line-clamp-1"
                    >
                      {dish.name}
                    </h3>

                    <p
                      onClick={() => onNavigate(`/restaurants/${dish.restaurantId}`)}
                      className="text-xs text-cravio-muted hover:text-cravio-charcoal font-medium cursor-pointer"
                    >
                      By <span className="underline decoration-cravio-accent/40">{dish.restaurantName}</span>
                    </p>

                    <p className="text-xs text-cravio-muted/80 line-clamp-2 leading-relaxed pt-1">
                      {dish.description}
                    </p>
                  </div>

                  {/* Price & Action Button */}
                  <div className="pt-4 border-t border-cravio-border/60 flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif text-2xl font-bold text-cravio-charcoal">
                        ₹{dish.price}
                      </span>
                      {dish.originalPrice && (
                        <span className="text-xs text-cravio-muted line-through">
                          ₹{dish.originalPrice}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openDishModal(dish)}
                        className="p-2.5 rounded-2xl bg-cravio-cream hover:bg-cravio-border text-cravio-charcoal transition-colors"
                        title="Quick View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => addToCart(dish)}
                        className="px-4 py-2.5 rounded-2xl bg-cravio-accent hover:bg-cravio-accentHover text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md transition-transform hover:scale-105 active:scale-95"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
