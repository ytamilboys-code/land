import React from 'react';
import { 
  ArrowLeftRight, 
  Triangle, 
  Square, 
  Grid,
  History, 
  Table as TableIcon, 
  Sparkles,
  MapPin,
  ChevronDown,
  Layers,
  Zap
} from 'lucide-react';
import { Language, ViewType, Region } from '../types';
import { TRANSLATIONS, STATES_BY_REGION } from '../constants';
import AdBanner from './AdBanner';

interface HomeProps {
  lang: Language;
  setView: (v: ViewType) => void;
  region: Region;
  setRegion: (r: Region) => void;
  state: string;
  setState: (s: string) => void;
  isPremium: boolean;
}

const Home: React.FC<HomeProps> = ({ lang, setView, region, setRegion, state, setState, isPremium }) => {
  const t = TRANSLATIONS[lang];

  const features = [
    { id: 'CONVERTER', label: t.convert, icon: ArrowLeftRight, color: 'bg-blue-600', desc: lang === 'en' ? 'Quick Units' : 'அலகுகள் மாற்றம்' },
    { id: 'CUSTOM_CONVERTER', label: t.customConvert, icon: Zap, color: 'bg-emerald-600', desc: lang === 'en' ? 'User Units' : 'விருப்ப அலகுகள்' },
    { id: 'SIMPLE_AREA', label: t.simpleArea, icon: Square, color: 'bg-blue-700', desc: lang === 'en' ? 'L x W Area' : 'நீளம் x அகலம்' },
    { id: 'TRIANGLE_AREA', label: t.triangleArea, icon: Triangle, color: 'bg-emerald-700', desc: lang === 'en' ? '3-Side Land' : 'மூன்று பக்க நிலம்' },
    { id: 'FOUR_SIDE_AREA', label: t.fourSideArea, icon: Grid, color: 'bg-blue-800', desc: lang === 'en' ? 'Irregular Plot' : 'சீரற்ற நிலம்' },
    { id: 'MULTIPLE_AREA', label: t.multipleArea, icon: Layers, color: 'bg-emerald-800', desc: lang === 'en' ? 'Add Plots' : 'பரப்புகளைக் கூட்ட' },
    { id: 'HISTORY', label: t.history, icon: History, color: 'bg-slate-600', desc: lang === 'en' ? 'Recent Calcs' : 'கடந்த காலங்கள்' },
    { id: 'TABLE', label: t.table, icon: TableIcon, color: 'bg-slate-700', desc: lang === 'en' ? 'References' : 'அளவீட்டு முறைகள்' },
  ];

  return (
    <div className="p-5 animate-in fade-in slide-in-from-bottom-4 duration-500 font-tamil">
      {/* Region Picker */}
      <section className="mb-6 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-2 mb-3 text-blue-700 font-black text-sm uppercase">
          <MapPin size={16} className="text-emerald-500" />
          <span className="tracking-tight">{lang === 'en' ? 'State Selection' : 'மாநிலத் தேர்வு'}</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="relative group">
            <label className="text-[10px] text-slate-400 absolute top-2 left-3 font-bold uppercase tracking-wider">{t.region}</label>
            <select 
              value={region}
              onChange={(e) => {
                const newRegion = e.target.value as Region;
                setRegion(newRegion);
                setState(STATES_BY_REGION[newRegion][0]);
              }}
              className="w-full pt-6 pb-2 px-3 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-blue-500 text-sm font-bold appearance-none transition-all group-hover:bg-slate-100 outline-none"
            >
              {Object.values(Region).map(r => (
                <option key={r} value={r}>
                  {lang === 'en' ? r : (r === 'South' ? 'தெற்கு' : r === 'North' ? 'வடக்கு' : r === 'East' ? 'கிழக்கு' : 'மேற்கு')}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-300" size={14} />
          </div>
          <div className="relative group">
            <label className="text-[10px] text-slate-400 absolute top-2 left-3 font-bold uppercase tracking-wider">{t.state}</label>
            <select 
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="w-full pt-6 pb-2 px-3 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-blue-500 text-sm font-bold appearance-none transition-all group-hover:bg-slate-100 outline-none"
            >
              {STATES_BY_REGION[region].map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-300" size={14} />
          </div>
        </div>
      </section>

      {/* Inline Banner Ad */}
      {!isPremium && <AdBanner lang={lang} inline={true} />}

      {/* Feature Grid */}
      <div className="grid grid-cols-2 gap-4">
        {features.map((f) => (
          <button
            key={f.id}
            onClick={() => setView(f.id as ViewType)}
            className="flex flex-col items-start p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-blue-300 hover:shadow-lg transition-all group text-left relative overflow-hidden active:scale-95"
          >
            <div className={`${f.color} p-3 rounded-2xl text-white mb-3 group-hover:scale-110 transition-transform relative z-10 shadow-md`}>
              <f.icon size={20} />
            </div>
            <h3 className="font-black text-slate-800 text-xs mb-0.5 leading-tight z-10">{f.label}</h3>
            <p className="text-slate-400 text-[9px] font-bold z-10 leading-tight uppercase tracking-tighter">{f.desc}</p>
            <div className={`absolute -right-4 -bottom-4 w-16 h-16 ${f.color} opacity-5 rounded-full group-hover:scale-150 transition-transform`}></div>
          </button>
        ))}
      </div>

      {/* AI Promotion Card */}
      <button 
        onClick={() => setView('AI_CHAT')}
        className="w-full mt-6 bg-brand-gradient p-5 rounded-2xl text-white flex items-center justify-between shadow-xl relative overflow-hidden group active:scale-[0.98] transition-transform"
      >
        <div className="relative z-10 text-left">
          <h3 className="font-black text-lg flex items-center gap-2">
            <Sparkles size={20} className="text-amber-400 animate-pulse" />
            {t.aiAssistant}
          </h3>
          <p className="text-white/80 text-xs mt-1 font-bold">
            {lang === 'en' ? 'Ask our Land AI for instant guidance' : 'எங்கள் நில AI-யிடம் உடனடி உதவி பெறுங்கள்'}
          </p>
        </div>
        <div className="bg-white/20 p-2 rounded-full z-10 border border-white/20">
          <ChevronDown size={24} className="-rotate-90" />
        </div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform"></div>
      </button>

      <div className="mt-8 text-center text-slate-400 text-[10px] uppercase font-black tracking-widest pb-10">
        <p>© 2025 நில அளவீடு – LAND AREA CALCULATOR</p>
        <p className="mt-1 text-blue-600/60 font-black tracking-tight">ACCURATE • PROFESSIONAL • INDIAN STANDARD</p>
      </div>
    </div>
  );
};

export default Home;