import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapContainer, ImageOverlay, Marker, useMap, ZoomControl } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ArrowLeft, RotateCcw, Clock, Info } from 'lucide-react';
import { EXHIBITION_CONFIG } from '../config/exhibitionData';
import PointDetail from './PointDetail';

// Custom Marker for heritage points
const heritageIcon = L.divIcon({
  className: 'custom-heritage-marker',
  html: `<div class="w-8 h-8 bg-[#8b0000] rounded-full border-4 border-[#fcfaf7] shadow-xl flex items-center justify-center">
           <div class="w-2 h-2 bg-[#fcfaf7] rounded-full animate-pulse"></div>
         </div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16]
});

interface MapPageProps {
  onBack: () => void;
}

const MapPage = ({ onBack }: MapPageProps) => {
  const [selectedYear, setSelectedYear] = React.useState<"1950" | "2000" | null>(null);
  const [selectedPoint, setSelectedPoint] = React.useState<any>(null);
  const [mapInstance, setMapInstance] = React.useState<L.Map | null>(null);

  const currentMapConfig = selectedYear ? EXHIBITION_CONFIG.maps[selectedYear] : null;

  const resetView = () => {
    if (mapInstance && currentMapConfig) {
      mapInstance.fitBounds(currentMapConfig.bounds as any);
    }
  };

  return (
    <div className="pt-20 h-screen flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-heritage-ink/10 flex items-center justify-between bg-white/50 backdrop-blur-sm z-20">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-heritage-ink/60 hover:text-heritage-red transition-colors font-sans text-xs tracking-widest uppercase"
        >
          <ArrowLeft className="w-4 h-4" />
          返回首页
        </button>
        
        <div className="flex items-center gap-4">
          <Clock className="w-4 h-4 text-heritage-red" />
          <h2 className="font-serif italic text-xl">历史地理信息系统</h2>
        </div>

        <button 
          onClick={resetView}
          disabled={!selectedYear}
          className="flex items-center gap-2 text-heritage-ink/60 hover:text-heritage-red transition-colors font-sans text-xs tracking-widest uppercase disabled:opacity-30"
        >
          <RotateCcw className="w-4 h-4" />
          重置视图
        </button>
      </div>

      <div className="flex-1 relative flex bg-[#f0ede6]">
        {/* Map Container */}
        <div className="flex-1 relative">
          {!selectedYear ? (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#f0ede6]/95 backdrop-blur-sm">
              <div className="text-center max-w-md px-6">
                <Landmark className="w-16 h-16 text-heritage-red/20 mx-auto mb-6" />
                <h3 className="font-serif text-3xl mb-4 italic">请选择测绘年代</h3>
                <p className="text-heritage-ink/50 font-serif text-lg italic leading-relaxed mb-8">
                  点击下方时间轴，开启天穆村的空间记忆之旅。我们为您准备了建国初期与千禧之交两段珍贵的地图资料。
                </p>
                <div className="flex justify-center gap-4">
                   <div className="flex items-center gap-2 text-xs text-heritage-ink/30 uppercase tracking-widest">
                     <div className="w-8 h-[1px] bg-heritage-ink/20"></div>
                     SELECT ERA
                     <div className="w-8 h-[1px] bg-heritage-ink/20"></div>
                   </div>
                </div>
              </div>
            </div>
          ) : null}

          <MapContainer 
            center={[39.2, 117.2]} 
            zoom={13} 
            className="w-full h-full"
            zoomControl={false}
            ref={setMapInstance as any}
          >
            <ZoomControl position="topright" />
            
            {selectedYear && currentMapConfig && (
              <>
                <ImageOverlay
                  url={currentMapConfig.imageUrl}
                  bounds={currentMapConfig.bounds as any}
                  opacity={0.8}
                />
                
                {currentMapConfig.points.map((pt) => (
                  <Marker 
                    key={pt.id} 
                    position={pt.coords} 
                    icon={heritageIcon}
                    eventHandlers={{
                      click: () => setSelectedPoint(pt)
                    }}
                  />
                ))}
              </>
            )}
          </MapContainer>
        </div>

        {/* Info Sidebar (Desktop) / Info Panel (Mobile) */}
        {selectedYear && (
          <div className="hidden lg:block w-80 border-l border-heritage-ink/10 bg-white shadow-xl p-8 overflow-y-auto">
            <span className="text-heritage-gold uppercase tracking-[0.2em] font-sans text-[10px] mb-4 block">
              当前视角: {selectedYear}年
            </span>
            <h3 className="font-serif italic text-2xl mb-6">地理索引</h3>
            <div className="space-y-6">
              {currentMapConfig?.points.map(pt => (
                <button 
                  key={pt.id}
                  onClick={() => setSelectedPoint(pt)}
                  className="w-full text-left p-4 hover:bg-heritage-cream/50 rounded-xl transition-all border border-transparent hover:border-heritage-ink/5 group"
                >
                   <span className="block font-serif text-lg mb-1 group-hover:text-heritage-red transition-colors">{pt.title}</span>
                   <span className="block text-xs text-heritage-ink/40 font-sans tracking-wide truncate">{pt.description}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Time Axis Control */}
      <div className="bg-heritage-ink py-10 px-6 z-20">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-12">
          {/* 1950 */}
          <button 
            onClick={() => setSelectedYear("1950")}
            className={`flex-1 group text-center cursor-pointer transition-all ${selectedYear === '1950' ? 'scale-110' : 'opacity-40 grayscale hover:opacity-100 hover:grayscale-0'}`}
          >
            <div className={`h-1 mx-auto mb-6 transition-all ${selectedYear === '1950' ? 'bg-heritage-gold w-full' : 'bg-white/20 w-8'}`} />
            <span className="block font-serif italic text-3xl text-white mb-2">1950</span>
            <span className="block text-[10px] uppercase font-sans tracking-[0.3em] text-heritage-gold/60">建国初期</span>
          </button>

          <div className="w-12 h-[1px] bg-white/10 hidden md:block" />

          {/* 2000 */}
          <button 
            onClick={() => setSelectedYear("2000")}
            className={`flex-1 group text-center cursor-pointer transition-all ${selectedYear === '2000' ? 'scale-110' : 'opacity-40 grayscale hover:opacity-100 hover:grayscale-0'}`}
          >
            <div className={`h-1 mx-auto mb-6 transition-all ${selectedYear === '2000' ? 'bg-heritage-gold w-full' : 'bg-white/20 w-8'}`} />
            <span className="block font-serif italic text-3xl text-white mb-2">2000</span>
            <span className="block text-[10px] uppercase font-sans tracking-[0.3em] text-heritage-gold/60">千禧之交</span>
          </button>
        </div>
      </div>

      {/* Point Detail Modal */}
      <AnimatePresence>
        {selectedPoint && (
          <PointDetail 
            point={selectedPoint} 
            onClose={() => setSelectedPoint(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// Help helper component if we need icon
const Landmark = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" height="24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg"><line x1="3" x2="21" y1="22" /><line x1="6" x2="6" y1="18" /><line x1="10" x2="10" y1="18" /><line x1="14" x2="14" y1="18" /><line x1="18" x2="18" y1="18" /><path d="M12 2 2 7v1h20V7L12 2Z" /><path d="M2 22v-3a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3" /></svg>
);

export default MapPage;
