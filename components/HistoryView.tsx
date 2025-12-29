
import React from 'react';
import { History, Trash2, Calendar, ChevronRight } from 'lucide-react';
import { Language, HistoryItem } from '../types';
import { TRANSLATIONS } from '../constants';

interface HistoryViewProps {
  lang: Language;
  history: HistoryItem[];
  onBack: () => void;
  onClear: () => void;
}

const HistoryView: React.FC<HistoryViewProps> = ({ lang, history, onClear }) => {
  const t = TRANSLATIONS[lang];

  if (history.length === 0) {
    return (
      <div className="p-10 flex flex-col items-center justify-center text-center space-y-4 h-[60vh] opacity-40 grayscale">
        <div className="bg-slate-100 p-8 rounded-full text-slate-300">
          <History size={80} strokeWidth={1.5} />
        </div>
        <p className="text-slate-500 font-black uppercase text-xs tracking-[0.2em]">{lang === 'en' ? 'No History Log' : 'வரலாறு இல்லை'}</p>
        <p className="text-slate-400 text-[10px] font-bold">Your land calculations will appear here</p>
      </div>
    );
  }

  return (
    <div className="p-5 space-y-4 animate-in slide-in-from-right duration-300 pb-20">
      <div className="flex justify-between items-center mb-2 px-1">
        <h3 className="text-slate-400 text-[10px] font-black uppercase tracking-[0.15em]">{history.length} Saved Entries</h3>
        <button onClick={onClear} className="text-rose-500 text-[10px] font-black flex items-center gap-1.5 hover:bg-rose-50 px-3 py-1.5 rounded-full border border-rose-100 transition-colors uppercase tracking-widest">
          <Trash2 size={14} /> {t.clearHistory}
        </button>
      </div>
      
      <div className="space-y-3">
        {history.map((item) => (
          <div key={item.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm group hover:border-blue-200 transition-all active:scale-[0.98]">
            <div className="flex justify-between items-start mb-3">
              <span className="bg-blue-50 text-blue-600 text-[10px] font-black px-2 py-1 rounded uppercase tracking-wider">
                {item.type}
              </span>
              <span className="text-[10px] font-bold text-slate-300 flex items-center gap-1.5">
                <Calendar size={12} className="opacity-50" /> {new Date(item.date).toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' })}
              </span>
            </div>
            <h4 className="font-black text-slate-800 text-sm mb-1 uppercase tracking-tight">{item.title}</h4>
            <div className="flex items-center justify-between">
              <p className="text-[#1E88E5] font-black text-2xl">{item.result}</p>
              <div className="p-1.5 bg-slate-50 rounded-full text-slate-200 group-hover:text-blue-500 group-hover:bg-blue-50 transition-all">
                <ChevronRight size={18} />
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-50">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide leading-relaxed">{item.details}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryView;
