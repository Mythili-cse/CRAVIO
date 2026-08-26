import React, { useState, useEffect } from 'react';
import { useCravioStore } from '../../store/useCravioStore';
import { ShoppingBag, Heart, Search, User as UserIcon, Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cart = useCravioStore(s => s.cart);
  const favoriteDishIds = useCravioStore(s => s.favoriteDishIds);
  const toggleSearchModal = useCravioStore(s => s.toggleSearchModal);

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Explore', path: '/discover' },
    { label: 'Cravings', path: '/discover?view=cravings' },
    { label: 'Restaurants', path: '/restaurants' },
    { label: 'Favorites', path: '/favorites' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-cravio-darkBg/90 backdrop-blur-xl border-b border-white/10 py-3 shadow-2xl'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo & Slogan */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('/')}>
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cravio-accent via-amber-500 to-amber-200 flex items-center justify-center shadow-lg shadow-cravio-accent/30">
            <span className="font-serif text-xl font-bold text-cravio-darkBg">C</span>
          </div>
          <div>
            <span className="font-serif text-2xl font-bold tracking-tight text-white block leading-none">
              CRAVIO
            </span>
            <span className="text-[10px] uppercase tracking-widest text-amber-200/90 font-medium hidden sm:block">
              Discover by Craving
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(link => {
            const isActive = currentPath === link.path || (link.path !== '/' && currentPath.startsWith(link.path));

            return (
              <button
                key={link.label}
                onClick={() => onNavigate(link.path)}
                className={`text-xs font-semibold uppercase tracking-wider transition-all relative py-1 ${
                  isActive ? 'text-cravio-accent font-bold' : 'text-cravio-cream/80 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-cravio-accent rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* AI Search Access */}
          <button
            onClick={() => toggleSearchModal(true)}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all border border-white/15 flex items-center gap-2"
            title="Search AI Cravings"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-semibold hidden lg:inline">Ask AI</span>
          </button>

          {/* Favorites */}
          <button
            onClick={() => onNavigate('/favorites')}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all relative border border-white/15"
            title="Favorites"
          >
            <Heart className="w-4 h-4" />
            {favoriteDishIds.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-cravio-accent text-[10px] font-bold text-white flex items-center justify-center">
                {favoriteDishIds.length}
              </span>
            )}
          </button>

          {/* Cart Drawer Button */}
          <button
            onClick={() => onNavigate('/cart')}
            className="px-4 py-2.5 rounded-full bg-cravio-accent hover:bg-cravio-accentHover text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-cravio-accent/30 transition-transform active:scale-95"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Basket</span>
            {cartItemCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-white text-cravio-darkBg text-[10px] font-extrabold">
                {cartItemCount}
              </span>
            )}
          </button>

          {/* Profile */}
          <button
            onClick={() => onNavigate('/profile')}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all border border-white/15 hidden sm:flex"
            title="Profile"
          >
            <UserIcon className="w-4 h-4" />
          </button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-full bg-white/10 text-white md:hidden"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Slide-down Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-cravio-darkBg/95 border-b border-white/10 px-4 py-6 space-y-4"
          >
            {navLinks.map(link => (
              <button
                key={link.label}
                onClick={() => {
                  onNavigate(link.path);
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left py-2 text-sm font-semibold uppercase tracking-wider text-white hover:text-cravio-accent"
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
