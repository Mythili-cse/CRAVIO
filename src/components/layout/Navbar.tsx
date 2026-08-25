import React, { useState, useEffect } from 'react';
import { useCravioStore } from '../../store/useCravioStore';
import { Search, Heart, ShoppingBag, User as UserIcon, UtensilsCrossed, Compass, Store, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const cart = useCravioStore(s => s.cart);
  const favoriteDishIds = useCravioStore(s => s.favoriteDishIds);
  const favoriteRestaurantIds = useCravioStore(s => s.favoriteRestaurantIds);
  const toggleCartDrawer = useCravioStore(s => s.toggleCartDrawer);
  const toggleSearchModal = useCravioStore(s => s.toggleSearchModal);

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalFavoritesCount = favoriteDishIds.length + favoriteRestaurantIds.length;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHeroPage = currentPath === '/';

  return (
    <>
      {/* Desktop Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-cravio-darkBg/90 backdrop-blur-md border-b border-cravio-borderDark/40 py-3.5 shadow-cravio-dark text-white'
            : isHeroPage
            ? 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5 text-white'
            : 'bg-cravio-bg/90 backdrop-blur-md border-b border-cravio-border py-4 text-cravio-charcoal'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => onNavigate('/')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cravio-accent to-amber-500 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
              <UtensilsCrossed className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif tracking-widest text-2xl font-bold uppercase leading-none font-serif">
                CRAVIO
              </span>
              <span className={`text-[9px] uppercase tracking-[0.2em] font-medium ${isScrolled || isHeroPage ? 'text-amber-300' : 'text-cravio-accent'}`}>
                Discover Your Craving
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <button
              onClick={() => onNavigate('/')}
              className={`transition-colors relative py-1 ${
                currentPath === '/' ? 'text-cravio-accent font-semibold' : 'hover:opacity-80'
              }`}
            >
              Home
              {currentPath === '/' && (
                <motion.div layoutId="navIndicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-cravio-accent rounded-full" />
              )}
            </button>

            <button
              onClick={() => onNavigate('/discover')}
              className={`transition-colors relative py-1 flex items-center gap-1.5 ${
                currentPath === '/discover' ? 'text-cravio-accent font-semibold' : 'hover:opacity-80'
              }`}
            >
              <Compass className="w-4 h-4" />
              Discover Dishes
              {currentPath === '/discover' && (
                <motion.div layoutId="navIndicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-cravio-accent rounded-full" />
              )}
            </button>

            <button
              onClick={() => onNavigate('/restaurants')}
              className={`transition-colors relative py-1 flex items-center gap-1.5 ${
                currentPath.startsWith('/restaurants') ? 'text-cravio-accent font-semibold' : 'hover:opacity-80'
              }`}
            >
              <Store className="w-4 h-4" />
              Restaurants
              {currentPath.startsWith('/restaurants') && (
                <motion.div layoutId="navIndicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-cravio-accent rounded-full" />
              )}
            </button>

            <button
              onClick={() => onNavigate('/smart-ai')}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500/20 to-cravio-accent/20 border border-amber-500/30 text-amber-300 hover:border-amber-500/60 transition-all text-xs font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              AI Craving Matcher
            </button>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3 md:gap-5">
            {/* Quick Search Button */}
            <button
              onClick={() => toggleSearchModal(true)}
              className={`p-2.5 rounded-full transition-all ${
                isScrolled || isHeroPage
                  ? 'bg-white/10 hover:bg-white/20 text-white'
                  : 'bg-cravio-cream hover:bg-cravio-border text-cravio-charcoal'
              }`}
              title="Search dishes & restaurants"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Favorites Button */}
            <button
              onClick={() => onNavigate('/favorites')}
              className={`p-2.5 rounded-full relative transition-all ${
                isScrolled || isHeroPage
                  ? 'bg-white/10 hover:bg-white/20 text-white'
                  : 'bg-cravio-cream hover:bg-cravio-border text-cravio-charcoal'
              }`}
              title="Saved Favorites"
            >
              <Heart className={`w-4 h-4 ${totalFavoritesCount > 0 ? 'fill-cravio-accent text-cravio-accent' : ''}`} />
              {totalFavoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-cravio-accent text-white text-[10px] font-bold flex items-center justify-center shadow">
                  {totalFavoritesCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => toggleCartDrawer(true)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-cravio-accent hover:bg-cravio-accentHover text-white font-medium shadow-md transition-transform hover:scale-105 active:scale-95 text-xs sm:text-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline font-semibold">Cart</span>
              {cartItemsCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-white text-cravio-accent text-xs font-bold flex items-center justify-center ml-0.5">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Profile Avatar */}
            <button
              onClick={() => onNavigate('/profile')}
              className="w-9 h-9 rounded-full overflow-hidden border-2 border-cravio-accent/40 hover:border-cravio-accent transition-all shadow-sm"
              title="User Profile"
            >
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                alt="User Profile"
                className="w-full h-full object-cover"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-cravio-darkBg/95 backdrop-blur-lg border-t border-cravio-borderDark px-3 py-2 flex items-center justify-around text-xs text-cravio-mutedLight">
        <button
          onClick={() => onNavigate('/')}
          className={`flex flex-col items-center gap-1 p-1 ${currentPath === '/' ? 'text-cravio-accent font-semibold' : ''}`}
        >
          <UtensilsCrossed className="w-5 h-5" />
          <span>Home</span>
        </button>

        <button
          onClick={() => onNavigate('/discover')}
          className={`flex flex-col items-center gap-1 p-1 ${currentPath === '/discover' ? 'text-cravio-accent font-semibold' : ''}`}
        >
          <Compass className="w-5 h-5" />
          <span>Discover</span>
        </button>

        <button
          onClick={() => onNavigate('/restaurants')}
          className={`flex flex-col items-center gap-1 p-1 ${currentPath.startsWith('/restaurants') ? 'text-cravio-accent font-semibold' : ''}`}
        >
          <Store className="w-5 h-5" />
          <span>Places</span>
        </button>

        <button
          onClick={() => onNavigate('/favorites')}
          className={`flex flex-col items-center gap-1 p-1 relative ${currentPath === '/favorites' ? 'text-cravio-accent font-semibold' : ''}`}
        >
          <Heart className="w-5 h-5" />
          <span>Saved</span>
          {totalFavoritesCount > 0 && (
            <span className="absolute top-0 right-3 w-3.5 h-3.5 rounded-full bg-cravio-accent text-white text-[9px] font-bold flex items-center justify-center">
              {totalFavoritesCount}
            </span>
          )}
        </button>

        <button
          onClick={() => onNavigate('/profile')}
          className={`flex flex-col items-center gap-1 p-1 ${currentPath === '/profile' ? 'text-cravio-accent font-semibold' : ''}`}
        >
          <UserIcon className="w-5 h-5" />
          <span>Profile</span>
        </button>
      </div>
    </>
  );
};
