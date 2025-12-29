
import React from 'react';
import { Calculator, Sparkles } from 'lucide-react';
import { Language } from '../types';

interface SplashScreenProps {
  lang: Language;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ lang }) => {
  return (
    <div className="min-h-screen bg-brand-gradient flex flex-col items-center justify-center text-white max-w-md mx-auto relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/20 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl"></div>
      <div className="absolute top-1/4 right-10 opacity-20 animate-pulse">
        <Sparkles size={40} />
      </div>

      <div className="relative z-10 flex flex-col items-center animate-in zoom-in duration-700 font-tamil">
        <div className="bg-white p-6 rounded-[2.5rem] shadow-2xl mb-8 transform -rotate-6 border-4 border-white/20">
          <Calculator size={72} className="text-blue-600" />
        </div>
        
        <div className="text-center space-y-2">
          <h1 className="text-5xl font-black tracking-tighter uppercase drop-shadow-md">
            {lang === 'ta' ? 'நில அளவீடு' : 'Land Area'}
          </h1>
          <h1 className="text-3xl font-black tracking-tight uppercase text-amber-400 opacity-90">
            {lang === 'ta' ? 'இந்திய பதிப்பு' : 'India Edition'}
          </h1>
        </div>
        
        <p className="mt-8 text-white/40 text-[10px] font-black uppercase tracking-[0.4em]">
          Professional Survey Tool • 2025
        </p>

        <div className="mt-12 flex gap-3">
          <div className="w-2.5 h-2.5 bg-amber-400 rounded-full animate-bounce delay-75 shadow-lg shadow-amber-400/20"></div>
          <div className="w-2.5 h-2.5 bg-white/40 rounded-full animate-bounce delay-150"></div>
          <div className="w-2.5 h-2.5 bg-white/60 rounded-full animate-bounce delay-300"></div>
        </div>
      </div>

      <div className="absolute bottom-12 text-center opacity-40 px-10">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-1">Standardized for India</p>
        <div className="h-px w-24 bg-white/20 mx-auto"></div>
      </div>
    </div>
  );
};

export default SplashScreen;
