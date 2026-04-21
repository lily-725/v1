import React from 'react';
import { motion } from 'motion/react';
import { Menu, X, Landmark, Scroll, Camera, MapPin } from 'lucide-react';

interface NavbarProps {
  onNavigate: (page: 'home' | 'exhibition' | 'map') => void;
  current: string;
}

const Navbar = ({ onNavigate, current }: NavbarProps) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-heritage-cream/80 backdrop-blur-md border-b border-heritage-ink/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <button 
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <Landmark className="w-6 h-6 text-heritage-red group-hover:rotate-12 transition-transform" />
          <span className="font-serif text-2xl font-bold tracking-tight">天穆村 · 地方志</span>
        </button>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-heritage-ink/70">
          <button 
            onClick={() => onNavigate('home')}
            className={`hover:text-heritage-red transition-colors ${current === 'home' ? 'text-heritage-red' : ''}`}
          >
            首页
          </button>
          <button 
            onClick={() => onNavigate('exhibition')}
            className={`hover:text-heritage-red transition-colors ${current === 'exhibition' ? 'text-heritage-red' : ''}`}
          >
            展览
          </button>
          <button 
            onClick={() => onNavigate('map')}
            className={`hover:text-heritage-red transition-colors ${current === 'map' ? 'text-heritage-red' : ''}`}
          >
            地图
          </button>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-heritage-cream border-b border-heritage-ink/10 px-6 py-8 flex flex-col gap-6 text-lg font-serif italic"
        >
          <a href="#history" onClick={() => setIsOpen(false)}>历史溯源</a>
          <a href="#eras" onClick={() => setIsOpen(false)}>时代变迁</a>
          <a href="#landmarks" onClick={() => setIsOpen(false)}>历史胜迹</a>
          <a href="#gallery" onClick={() => setIsOpen(false)}>影像珍藏</a>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
