import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  onNavigate: (page: 'home' | 'exhibition' | 'map') => void;
}

const Hero = ({ onNavigate }: HeroProps) => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1518709368323-96b6e4e5bc0b?q=80&w=2670&auto=format&fit=crop" 
          alt="Historical Landscape"
          className="w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 hero-overlay" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="block text-heritage-cream/60 uppercase tracking-[0.3em] font-sans text-xs mb-6">
            寻根溯源 · 守护文脉
          </span>
          <h1 className="text-6xl md:text-8xl text-heritage-cream mb-12 leading-[0.9]">
            每一块砖石<br />
            <span className="serif-italic lowercase">都有它的低语</span>
          </h1>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <button 
              onClick={() => onNavigate('exhibition')}
              className="px-10 py-4 bg-heritage-cream text-heritage-ink font-serif italic text-xl hover:bg-heritage-gold transition-all duration-300 hover:tracking-widest"
            >
              去看展览
            </button>
            <button 
              onClick={() => onNavigate('map')}
              className="px-10 py-4 border border-heritage-cream text-heritage-cream font-serif italic text-xl hover:bg-heritage-cream/10 transition-all duration-300 hover:tracking-widest"
            >
              去看地图
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-heritage-cream/40 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-widest font-sans">向下滚动</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
