import { ArrowLeft, ExternalLink, Landmark } from 'lucide-react';
import { EXHIBITION_CONFIG } from '../config/exhibitionData';

interface ExhibitionPageProps {
  onBack: () => void;
}

const ExhibitionPage = ({ onBack }: ExhibitionPageProps) => {
  return (
    <div className="pt-20 min-h-screen flex flex-col">
      <div className="max-w-7xl mx-auto px-6 py-8 w-full flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-heritage-ink/60 hover:text-heritage-red transition-colors font-sans text-sm tracking-widest uppercase"
        >
          <ArrowLeft className="w-4 h-4" />
          返回首页
        </button>
        
        <h2 className="font-serif italic text-2xl">线上展览陈列</h2>
        
        <a 
          href={EXHIBITION_CONFIG.exhibitionUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-heritage-ink/60 hover:text-heritage-red transition-colors font-sans text-sm tracking-widest uppercase"
        >
          全屏浏览
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      <div className="flex-1 px-6 pb-12">
        <div className="w-full h-[70vh] bg-heritage-ink/5 rounded-2xl overflow-hidden border border-heritage-ink/10 shadow-inner relative group">
          <iframe 
            src={EXHIBITION_CONFIG.exhibitionUrl} 
            className="w-full h-full border-none"
            title="Tianmu Village Museum"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
          
          {/* Fallback info if iframe is blocked (standard practice) */}
          <div className="absolute inset-0 z-[-1] flex items-center justify-center text-center p-12">
            <div className="max-w-md">
              <Landmark className="w-12 h-12 text-heritage-red mx-auto mb-4 opacity-20" />
              <p className="font-serif italic text-xl text-heritage-ink/40 mb-6">
                如果展览内容未正常显示，请点击下方按钮直接访问外部链接。
              </p>
              <a 
                href={EXHIBITION_CONFIG.exhibitionUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-8 py-3 bg-heritage-ink text-heritage-cream font-sans text-xs tracking-widest uppercase"
              >
                直接访问
              </a>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-heritage-ink text-heritage-cream py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-heritage-gold uppercase tracking-[0.3em] font-sans text-xs mb-6 block">
            展览说明
          </span>
          <p className="font-serif italic text-xl md:text-2xl leading-relaxed text-heritage-cream/70">
            “本展览由天穆村文脉传承小组发起，通过数字化手段复刻了五十年代至今的生活图景。正如那句古话：‘树高千丈，落叶归根’，我们希望通过这些影像，为每一位游子寻回故乡的记忆。”
          </p>
        </div>
      </section>
    </div>
  );
};

export default ExhibitionPage;
