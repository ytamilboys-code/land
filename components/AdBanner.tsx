import React from 'react';
import { Megaphone } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface AdBannerProps {
  lang: Language;
  inline?: boolean;
}

const AdBanner: React.FC<AdBannerProps> = ({ lang, inline = false }) => {
  const t = TRANSLATIONS[lang];
  const bannerId = "ca-app-pub-7039173584093169/1031080792";
  
  return (
    <div className={`w-full bg-[#f1f3f4] ${inline ? 'h-24 rounded-2xl mb-6 border border-slate-200 shadow-sm' : 'h-16 border-t border-slate-200 shadow-inner'} flex items-center justify-center relative overflow-hidden`}>
      <div className="flex items-center gap-4 px-4 w-full max-w-sm">
        <div className={`bg-slate-200 ${inline ? 'w-14 h-14' : 'w-12 h-12'} rounded flex items-center justify-center text-slate-400 shrink-0`}>
          <Megaphone size={inline ? 24 : 20} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="bg-amber-500 text-white px-1.5 rounded-[2px] text-[7px] font-black leading-tight">{t.ad_tag}</span>
            <span className="text-slate-600 text-[10px] font-bold truncate">{t.ad_label}</span>
          </div>
          <p className="text-[8px] text-slate-400 truncate font-mono opacity-80">{bannerId}</p>
          {inline && (
             <p className="text-[9px] text-slate-500 font-medium mt-1 leading-tight line-clamp-1">
               {lang === 'ta' ? 'மேம்பட்ட வசதிகளைப் பெற பிரீமியம் மாறவும்' : 'Upgrade to premium for advanced features'}
             </p>
          )}
        </div>
        <button className="bg-blue-600 text-white text-[9px] font-black px-3 py-1.5 rounded uppercase tracking-tighter shrink-0 shadow-sm active:scale-95 transition-transform">
          {lang === 'ta' ? 'விவரம்' : 'Learn More'}
        </button>
      </div>
      {/* Simulation Watermark */}
      <div className="absolute top-0 right-0 bg-slate-400/10 text-[6px] px-1 font-black text-slate-400 uppercase tracking-widest">Simulation</div>
    </div>
  );
};

export default AdBanner;