import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Pause, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { MapPoint } from '../config/exhibitionData';

interface PointDetailProps {
  point: MapPoint;
  onClose: () => void;
}

const PointDetail = ({ point, onClose }: PointDetailProps) => {
  const [isPlaying, setIsPlaying] = React.useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const [currentImgIndex, setCurrentImgIndex] = React.useState(0);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  React.useEffect(() => {
    // Reset and stop audio on unmount or point change
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, [point.id]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 overflow-y-auto"
    >
      <div className="absolute inset-0 bg-heritage-ink/90 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-6xl bg-heritage-cream rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[60vh]">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-2 bg-heritage-ink/10 hover:bg-heritage-red hover:text-heritage-cream rounded-full transition-all"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Left: Image Carousel */}
        <div className="w-full md:w-3/5 bg-black/5 relative group min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImgIndex}
              src={point.images[currentImgIndex]}
              alt={point.title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>

          {point.images.length > 1 && (
            <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => setCurrentImgIndex((prev) => (prev > 0 ? prev - 1 : point.images.length - 1))}
                className="p-3 bg-heritage-cream/20 backdrop-blur-md rounded-full text-white hover:bg-heritage-cream/40"
              >
                <ChevronLeft />
              </button>
              <button 
                onClick={() => setCurrentImgIndex((prev) => (prev < point.images.length - 1 ? prev + 1 : 0))}
                className="p-3 bg-heritage-cream/20 backdrop-blur-md rounded-full text-white hover:bg-heritage-cream/40"
              >
                <ChevronRight />
              </button>
            </div>
          )}
          
          <div className="absolute bottom-6 left-6 px-4 py-2 bg-black/40 backdrop-blur-md rounded-lg text-white/80 text-xs font-sans tracking-widest uppercase">
            {currentImgIndex + 1} / {point.images.length} ARCHIVE_IMG
          </div>
        </div>

        {/* Right: Content & Audio */}
        <div className="w-full md:w-2/5 p-8 md:p-12 flex flex-col bg-white">
          <div className="flex-1">
            <span className="text-heritage-gold uppercase tracking-[0.2em] font-sans text-[10px] mb-4 block">
              Historical Point of Interest
            </span>
            <h3 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              {point.title}
            </h3>
            <div className="prose prose-stone">
              <p className="text-heritage-ink/70 font-serif italic text-lg leading-relaxed mb-8">
                {point.description}
              </p>
            </div>
          </div>

          {/* Audio Player */}
          {point.audioUrl && (
            <div className="mt-8 pt-8 border-t border-heritage-ink/10">
              <div className="flex items-center gap-6">
                <button 
                  onClick={toggleAudio}
                  className="w-16 h-16 bg-heritage-ink text-heritage-cream rounded-full flex items-center justify-center hover:bg-heritage-red transition-colors shadow-lg active:scale-95"
                >
                  {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
                </button>
                <div>
                  <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-heritage-ink/40 block mb-1">
                    Oral History Audio
                  </span>
                  <span className="font-serif italic text-sm">
                    {isPlaying ? "正在回响史料音频..." : "点击播放时代的声音"}
                  </span>
                </div>
              </div>
              <audio 
                ref={audioRef} 
                src={point.audioUrl} 
                onEnded={() => setIsPlaying(false)}
              />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default PointDetail;
