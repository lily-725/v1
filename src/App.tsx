/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MapPage from './components/MapPage';
import ExhibitionPage from './components/ExhibitionPage';

type Page = 'home' | 'exhibition' | 'map';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  // Manual routing logic based on hash or state
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'exhibition') setCurrentPage('exhibition');
      else if (hash === 'map') setCurrentPage('map');
      else setCurrentPage('home');
    };

    window.addEventListener('hashchange', handleHash);
    handleHash(); // Initial check

    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const navigate = (page: Page) => {
    window.location.hash = page === 'home' ? '' : page;
  };

  return (
    <div className="min-h-screen bg-heritage-cream selection:bg-heritage-gold/30">
      <Navbar onNavigate={navigate} current={currentPage} />
      
      <main className="transition-all duration-500">
        {currentPage === 'home' && (
          <div className="animate-in fade-in duration-1000">
            <Hero onNavigate={navigate} />
          </div>
        )}
        
        {currentPage === 'exhibition' && (
          <div className="animate-in slide-in-from-bottom-4 fade-in duration-500">
            <ExhibitionPage onBack={() => navigate('home')} />
          </div>
        )}
        
        {currentPage === 'map' && (
          <div className="animate-in slide-in-from-bottom-4 fade-in duration-500">
            <MapPage onBack={() => navigate('home')} />
          </div>
        )}
      </main>

      <footer className="py-12 border-t border-heritage-ink/5 text-center text-heritage-ink/40 text-xs tracking-widest font-sans uppercase">
        © 2026 天穆村地方史研究小组 · 铭记历史 守护文脉
      </footer>
    </div>
  );
}
