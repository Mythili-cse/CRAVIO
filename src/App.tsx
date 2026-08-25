import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/layout/CartDrawer';
import { DishDetailModal } from './components/modals/DishDetailModal';
import { OrderTrackerModal } from './components/modals/OrderTrackerModal';
import { QuickSearchModal } from './components/modals/QuickSearchModal';
import { Toast } from './components/common/Toast';

import { HomePage } from './pages/HomePage';
import { DiscoverPage } from './pages/DiscoverPage';
import { RestaurantsPage } from './pages/RestaurantsPage';
import { RestaurantDetailPage } from './pages/RestaurantDetailPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { ProfilePage } from './pages/ProfilePage';

export const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>('/');

  // Scroll to top on navigation
  const handleNavigate = (path: string) => {
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Parse path & params
  const renderCurrentPage = () => {
    if (currentPath === '/') {
      return <HomePage onNavigate={handleNavigate} />;
    }

    if (currentPath.startsWith('/discover')) {
      const urlParams = new URLSearchParams(currentPath.split('?')[1] || '');
      const craving = urlParams.get('craving');
      const occasion = urlParams.get('occasion');
      return <DiscoverPage onNavigate={handleNavigate} urlCraving={craving} urlOccasion={occasion} />;
    }

    if (currentPath === '/smart-ai') {
      return (
        <div className="pt-24 bg-cravio-darkBg min-h-screen">
          <HomePage onNavigate={handleNavigate} />
        </div>
      );
    }

    if (currentPath === '/restaurants') {
      return <RestaurantsPage onNavigate={handleNavigate} />;
    }

    if (currentPath.startsWith('/restaurants/')) {
      const restId = currentPath.replace('/restaurants/', '');
      return <RestaurantDetailPage restaurantId={restId} onNavigate={handleNavigate} />;
    }

    if (currentPath === '/favorites') {
      return <FavoritesPage onNavigate={handleNavigate} />;
    }

    if (currentPath === '/cart') {
      return <CartPage onNavigate={handleNavigate} />;
    }

    if (currentPath === '/checkout') {
      return <CheckoutPage onNavigate={handleNavigate} />;
    }

    if (currentPath === '/profile') {
      return <ProfilePage onNavigate={handleNavigate} />;
    }

    return <HomePage onNavigate={handleNavigate} />;
  };

  return (
    <div className="min-h-screen bg-cravio-bg text-cravio-charcoal font-sans flex flex-col justify-between relative selection:bg-cravio-accent selection:text-white">
      {/* Translucent Navbar */}
      <Navbar currentPath={currentPath} onNavigate={handleNavigate} />

      {/* Main Page Area */}
      <main className="flex-1">
        {renderCurrentPage()}
      </main>

      {/* Editorial Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Slide-out Shopping Cart */}
      <CartDrawer onNavigate={handleNavigate} />

      {/* Modals & Overlays */}
      <DishDetailModal />
      <OrderTrackerModal />
      <QuickSearchModal onNavigate={handleNavigate} />

      {/* Global Toast Notification */}
      <Toast />
    </div>
  );
};

export default App;
