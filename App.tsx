import React, { useState, useEffect, useCallback } from 'react';
import { 
  Calculator, 
  ArrowLeftRight, 
  Triangle, 
  Square, 
  History, 
  Table as TableIcon, 
  Sparkles,
  ChevronLeft,
  Settings as SettingsIcon,
  Layers,
  X,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { Language, ViewType, Region, HistoryItem } from './types';
import { TRANSLATIONS } from './constants';
import Home from './components/Home';
import Converter from './components/Converter';
import CustomConverter from './components/CustomConverter';
import SimpleArea from './components/SimpleArea';
import TriangleArea from './components/TriangleArea';
import FourSideArea from './components/FourSideArea';
import MultipleArea from './components/MultipleArea';
import HistoryView from './components/HistoryView';
import UnitTable from './components/UnitTable';
import AiChat from './components/AiChat';
import Settings from './components/Settings';
import SplashScreen from './components/SplashScreen';
import AdBanner from './components/AdBanner';

const InterstitialAd: React.FC<{ lang: Language; onClose: () => void }> = ({ lang, onClose }) => {
  const [timeLeft, setTimeLeft] = useState(5);
  const t = TRANSLATIONS[lang];
  const interstitialId = "ca-app-pub-7039173584093169/5871687397";

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-6 text-white text-center animate-in fade-in duration-300">
      <button 
        onClick={timeLeft === 0 ? onClose : undefined} 
        className={`absolute top-6 right-6 p-2 bg-white/10 rounded-full transition-opacity ${timeLeft > 0 ? 'opacity-20 cursor-not-allowed' : 'opacity-100'}`}
      >
        <X size={24} />
      </button>
      
      <div className="w-full aspect-square max-w-xs bg-slate-900 rounded-2xl flex flex-col items-center justify-center border border-white/5 shadow-2xl overflow-hidden relative mb-8">
        <div className="bg-blue-600 px-3 py-1 text-[10px] font-bold uppercase absolute top-4 left-4 rounded flex items-center gap-1">
          <span className="bg-white/20 px-1 rounded">{t.ad_tag}</span>
          {lang === 'ta' ? 'முழுத்திரை விளம்பரம்' : 'Full Screen Ad'}
        </div>
        <Calculator size={80} className="text-blue-500 mb-4 animate-pulse" />
        <h2 className="text-xl font-black mb-2 px-6 font-tamil">{lang === 'ta' ? 'அனைத்து வசதிகளையும் பெறுங்கள்!' : 'Get All Pro Features!'}</h2>
        <p className="text-slate-400 text-sm px-8 leading-relaxed font-tamil">
          {lang === 'ta' ? 'விளம்பரங்கள் இல்லாத அனுபவத்திற்கு இப்போது பிரீமியம் மாறவும்.' : 'Upgrade to premium for an ad-free experience and advanced tools.'}
        </p>
        <div className="absolute bottom-4 left-0 w-full text-center">
           <p className="text-[7px] text-white/20 font-mono">{interstitialId}</p>
        </div>
      </div>
      
      <button 
        onClick={timeLeft === 0 ? onClose : undefined}
        className={`bg-blue-600 px-12 py-4 rounded-full font-bold text-lg transition-all shadow-xl flex items-center gap-3 font-tamil ${timeLeft > 0 ? 'opacity-50 grayscale cursor-not-allowed' : 'hover:bg-blue-700 active:scale-95'}`}
      >
        {timeLeft > 0 ? `${t.skip_ad} (${timeLeft}s)` : t.skip_ad}
      </button>
    </div>
  );
};

const AppOpenAd: React.FC<{ lang: Language; onComplete: () => void }> = ({ lang, onComplete }) => {
  const t = TRANSLATIONS[lang];
  const appOpenId = "ca-app-pub-7039173584093169/6259356742";

  return (
    <div className="fixed inset-0 z-[110] bg-white flex flex-col items-center justify-center animate-in fade-in duration-500">
      <div className="flex-1 flex flex-col items-center justify-center p-8">
         <div className="bg-slate-100 p-2 rounded text-[10px] font-bold text-slate-400 mb-6 uppercase tracking-widest">{t.ad_tag}</div>
         <div className="w-64 h-80 bg-slate-50 rounded-2xl border-2 border-slate-100 flex flex-col items-center justify-center p-6 shadow-sm">
            <div className="w-20 h-20 bg-blue-100 rounded-3xl flex items-center justify-center text-blue-600 mb-6">
              <Calculator size={40} />
            </div>
            <div className="h-4 w-32 bg-slate-200 rounded mb-2"></div>
            <div className="h-3 w-48 bg-slate-100 rounded mb-8"></div>
            <div className="w-full h-12 bg-blue-600 rounded-xl shadow-lg shadow-blue-200"></div>
            <p className="text-[6px] text-slate-300 font-mono mt-4 uppercase tracking-tighter">{appOpenId}</p>
         </div>
      </div>
      <div className="p-10 w-full">
        <button onClick={onComplete} className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold uppercase text-sm tracking-widest shadow-lg font-tamil active:scale-[0.98] transition-transform">
          {t.continue}
        </button>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [showAppOpen, setShowAppOpen] = useState(false);
  const [view, setView] = useState<ViewType>('HOME');
  const [lang, setLang] = useState<Language>(Language.TA);
  const [region, setRegion] = useState<Region>(Region.SOUTH);
  const [state, setState] = useState<string>('தமிழ்நாடு');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isPremium, setIsPremium] = useState(false);
  const [showInterstitial, setShowInterstitial] = useState(false);
  const [actionCount, setActionCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
      if (localStorage.getItem('land_calc_premium') !== 'true') {
        setShowAppOpen(true);
      }
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('land_calc_history');
    const savedPremium = localStorage.getItem('land_calc_premium');
    const savedLang = localStorage.getItem('land_calc_lang');
    if (saved) {
      try { setHistory(JSON.parse(saved)); } catch (e) {}
    }
    if (savedPremium === 'true') setIsPremium(true);
    if (savedLang) setLang(savedLang as Language);
  }, []);

  const triggerInterstitial = useCallback(() => {
    if (isPremium) return;
    
    setActionCount(prev => {
      const next = prev + 1;
      if (next % 3 === 0) {
        setShowInterstitial(true);
      }
      return next;
    });
  }, [isPremium]);

  const saveToHistory = useCallback((item: Omit<HistoryItem, 'id' | 'date'>) => {
    const newItem: HistoryItem = {
      ...item,
      id: Math.random().toString(36).substr(2, 9),
      date: Date.now()
    };
    const updated = [newItem, ...history].slice(0, 50);
    setHistory(updated);
    localStorage.setItem('land_calc_history', JSON.stringify(updated));
    triggerInterstitial();
  }, [history, triggerInterstitial]);

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('land_calc_history');
  };

  const togglePremium = () => {
    const newState = !isPremium;
    setIsPremium(newState);
    localStorage.setItem('land_calc_premium', newState.toString());
  };

  const changeLang = (l: Language) => {
    setLang(l);
    localStorage.setItem('land_calc_lang', l);
  };

  const t = TRANSLATIONS[lang];

  if (showSplash) {
    return <SplashScreen lang={lang} />;
  }

  if (showAppOpen && !isPremium) {
    return <AppOpenAd lang={lang} onComplete={() => setShowAppOpen(false)} />;
  }

  const renderView = () => {
    switch (view) {
      case 'HOME': return <Home lang={lang} setView={setView} region={region} state={state} setRegion={setRegion} setState={setState} isPremium={isPremium} />;
      case 'CONVERTER': return <Converter lang={lang} onBack={() => setView('HOME')} />;
      case 'CUSTOM_CONVERTER': return <CustomConverter lang={lang} onBack={() => setView('HOME')} />;
      case 'SIMPLE_AREA': return <SimpleArea lang={lang} onBack={() => setView('HOME')} onSave={saveToHistory} />;
      case 'TRIANGLE_AREA': return <TriangleArea lang={lang} onBack={() => setView('HOME')} onSave={saveToHistory} />;
      case 'FOUR_SIDE_AREA': return <FourSideArea lang={lang} onBack={() => setView('HOME')} onSave={saveToHistory} />;
      case 'MULTIPLE_AREA': return <MultipleArea lang={lang} onBack={() => setView('HOME')} onSave={saveToHistory} />;
      case 'HISTORY': return <HistoryView lang={lang} history={history} onBack={() => setView('HOME')} onClear={clearHistory} />;
      case 'TABLE': return <UnitTable lang={lang} onBack={() => setView('HOME')} />;
      case 'AI_CHAT': return <AiChat lang={lang} onBack={() => setView('HOME')} />;
      case 'SETTINGS': return <Settings lang={lang} setLang={changeLang} onBack={() => setView('HOME')} isPremium={isPremium} onTogglePremium={togglePremium} />;
      default: return <Home lang={lang} setView={setView} region={region} state={state} setRegion={setRegion} setState={setState} isPremium={isPremium} />;
    }
  };

  const getViewTitle = () => {
    if (view === 'HOME') return t.title;
    const key = view.toLowerCase().replace('_', '') as keyof typeof t;
    return (t as any)[key] || t.title;
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col max-w-md mx-auto shadow-2xl relative overflow-hidden border-x border-slate-200">
      {showInterstitial && <InterstitialAd lang={lang} onClose={() => setShowInterstitial(false)} />}
      
      <header className="bg-brand-gradient text-white p-4 sticky top-0 z-50 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          {view !== 'HOME' ? (
            <button onClick={() => setView('HOME')} className="p-1 hover:bg-black/10 rounded-full transition-colors">
              <ChevronLeft size={24} />
            </button>
          ) : (
            <div className="p-2 bg-white/20 rounded-lg shadow-inner">
              <Calculator size={20} />
            </div>
          )}
          <h1 className="font-black text-lg truncate tracking-tight font-tamil">
            {getViewTitle()}
          </h1>
        </div>
        
        <div className="flex items-center gap-2">
          {isPremium && (
            <div className="bg-amber-400 text-blue-900 p-1.5 rounded-full shadow-sm animate-pulse">
              <Sparkles size={16} />
            </div>
          )}
          <button 
            onClick={() => setView('SETTINGS')}
            className="p-2 hover:bg-black/10 rounded-full transition-colors"
          >
            <SettingsIcon size={20} />
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-24 font-tamil">
        {renderView()}
      </main>

      {!isPremium && <AdBanner lang={lang} />}

      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-slate-200 py-3 px-2 flex justify-around items-center z-40 shadow-[0_-4px_15px_rgba(0,0,0,0.08)]">
        <button onClick={() => setView('HOME')} className={`flex flex-col items-center p-2 transition-colors ${view === 'HOME' ? 'text-blue-600' : 'text-slate-400'}`}>
          <Calculator size={22} />
          <span className="text-[10px] font-black mt-1 font-tamil">{t.nav_home}</span>
        </button>
        <button onClick={() => setView('CONVERTER')} className={`flex flex-col items-center p-2 transition-colors ${view === 'CONVERTER' ? 'text-blue-600' : 'text-slate-400'}`}>
          <ArrowLeftRight size={22} />
          <span className="text-[10px] font-black mt-1 font-tamil">{t.nav_convert}</span>
        </button>
        <button onClick={() => setView('AI_CHAT')} className="flex flex-col items-center">
          <div className={`p-3 rounded-full -mt-10 shadow-lg border-4 border-white transition-all transform hover:scale-105 ${view === 'AI_CHAT' ? 'bg-brand-gradient text-white' : 'bg-white text-blue-600'}`}>
            <Sparkles size={24} />
          </div>
          <span className={`text-[10px] font-black mt-1 font-tamil ${view === 'AI_CHAT' ? 'text-blue-600' : 'text-slate-400'}`}>{t.nav_ai}</span>
        </button>
        <button onClick={() => setView('MULTIPLE_AREA')} className={`flex flex-col items-center p-2 transition-colors ${view === 'MULTIPLE_AREA' ? 'text-blue-600' : 'text-slate-400'}`}>
          <Layers size={22} />
          <span className="text-[10px] font-black mt-1 font-tamil">{t.nav_multiple}</span>
        </button>
        <button onClick={() => setView('HISTORY')} className={`flex flex-col items-center p-2 transition-colors ${view === 'HISTORY' ? 'text-blue-600' : 'text-slate-400'}`}>
          <History size={22} />
          <span className="text-[10px] font-black mt-1 font-tamil">{t.nav_history}</span>
        </button>
      </nav>
    </div>
  );
};

export default App;