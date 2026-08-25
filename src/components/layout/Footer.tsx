import React from 'react';
import { UtensilsCrossed, ArrowRight, Share2, Globe, Sparkles } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-cravio-darkBg text-white border-t border-cravio-borderDark/60 pt-16 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 pb-16 border-b border-cravio-borderDark/40">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-cravio-accent flex items-center justify-center text-white">
                <UtensilsCrossed className="w-4 h-4" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-widest uppercase">CRAVIO</span>
            </div>

            <p className="text-cravio-mutedLight text-sm max-w-sm leading-relaxed font-light">
              “DISCOVER YOUR CRAVING.”
              <br />
              A premium marketplace & recommendation platform connecting food lovers to artisanal kitchens, signature dishes, and memorable dining moments.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a href="#instagram" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cravio-mutedLight hover:text-cravio-accent hover:border-cravio-accent transition-colors">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#website" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cravio-mutedLight hover:text-cravio-accent hover:border-cravio-accent transition-colors">
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold tracking-wide text-amber-100 mb-4">Discovery</h4>
            <ul className="space-y-2.5 text-sm text-cravio-mutedLight font-light">
              <li>
                <button onClick={() => onNavigate('/discover')} className="hover:text-cravio-accent transition-colors">
                  Trending Dishes
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/restaurants')} className="hover:text-cravio-accent transition-colors">
                  Restaurants Directory
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/smart-ai')} className="hover:text-cravio-accent transition-colors flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  AI Craving Engine
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/favorites')} className="hover:text-cravio-accent transition-colors">
                  Saved Favorites
                </button>
              </li>
            </ul>
          </div>

          {/* Occasions */}
          <div>
            <h4 className="font-serif text-lg font-semibold tracking-wide text-amber-100 mb-4">Occasions</h4>
            <ul className="space-y-2.5 text-sm text-cravio-mutedLight font-light">
              <li>
                <button onClick={() => onNavigate('/discover?occasion=date-night')} className="hover:text-cravio-accent transition-colors">
                  Date Night Picks
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/discover?occasion=weekend-brunch')} className="hover:text-cravio-accent transition-colors">
                  Weekend Brunch
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/discover?occasion=late-night')} className="hover:text-cravio-accent transition-colors">
                  Late Night Cravings
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/discover?occasion=celebration')} className="hover:text-cravio-accent transition-colors">
                  Celebrations
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-lg font-semibold tracking-wide text-amber-100 mb-4">Culinary Digest</h4>
            <p className="text-xs text-cravio-mutedLight mb-3 leading-relaxed font-light">
              Get secret chef pop-ups, tasting menus, and curated discoveries in your inbox.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed to CRAVIO Culinary Digest!'); }} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="w-full bg-white/5 border border-cravio-borderDark rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-cravio-mutedLight focus:outline-none focus:border-cravio-accent transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 bottom-1.5 px-3 rounded-lg bg-cravio-accent text-white hover:bg-cravio-accentHover transition-colors flex items-center justify-center"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-cravio-mutedLight gap-4">
          <p>© {new Date().getFullYear()} CRAVIO Technologies Inc. All rights reserved.</p>
          <div className="flex items-center gap-6 font-light">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#contact" className="hover:text-white transition-colors">Partner With Us</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
