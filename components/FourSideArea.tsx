
import React, { useState } from 'react';
import { Grid, Save, RotateCcw, Info, HelpCircle } from 'lucide-react';
import { Language, HistoryItem } from '../types';
import { TRANSLATIONS, UNITS } from '../constants';

interface FourSideAreaProps {
  lang: Language;
  onBack: () => void;
  onSave: (item: Omit<HistoryItem, 'id' | 'date'>) => void;
}

const FourSideArea: React.FC<FourSideAreaProps> = ({ lang, onSave }) => {
  const [d1, setD1] = useState('');
  const [h1, setH1] = useState('');
  const [h2, setH2] = useState('');
  const t = TRANSLATIONS[lang];

  const diag = parseFloat(d1 || '0');
  const offset1 = parseFloat(h1 || '0');
  const offset2 = parseFloat(h2 || '0');
  const areaSqFt = 0.5 * diag * (offset1 + offset2);

  const handleSave = () => {
    if (areaSqFt <= 0) return;
    onSave({
      type: 'Irregular Plot',
      title: `Irregular: Diag ${diag}, Offsets ${h1}, ${h2}`,
      result: `${(areaSqFt / 435.6).toFixed(4)} Cents`,
      details: `Diagonal: ${diag}, Perpendiculars: ${h1}, ${h2}. Area = ${areaSqFt.toFixed(2)} Sq.Ft`
    });
    alert(lang === 'en' ? 'Saved' : 'சேமிக்கப்பட்டது');
  };

  return (
    <div className="p-5 space-y-6 animate-in slide-in-from-right duration-300">
      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-3 text-blue-800 shadow-sm">
        <HelpCircle className="shrink-0 mt-1 text-blue-500" size={18} />
        <p className="text-xs font-medium leading-relaxed">
          {lang === 'en' 
            ? 'For irregular 4-sided plots, measure a diagonal (d) and two perpendicular heights (h1, h2) from opposite corners.' 
            : 'சீரற்ற நான்கு பக்க நிலங்களுக்கு, ஒரு மூலைவிட்டத்தையும் (d) அதன் எதிரெதிர் முனைகளிலிருந்து செங்குத்து தூரத்தையும் (h1, h2) அளவிடவும்.'}
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        <div>
          <label className="text-[10px] font-black text-slate-400 uppercase block mb-1">{t.diagonal} ({t.feet})</label>
          <input 
            type="number"
            value={d1}
            onChange={(e) => setD1(e.target.value)}
            className="w-full bg-slate-50 border-none rounded-xl p-4 text-xl font-bold focus:ring-2 focus:ring-[#1E88E5] outline-none"
            placeholder="0.00"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase block mb-1">Offset 1 (h1)</label>
            <input 
              type="number"
              value={h1}
              onChange={(e) => setH1(e.target.value)}
              className="w-full bg-slate-50 border-none rounded-xl p-4 text-xl font-bold focus:ring-2 focus:ring-[#1E88E5] outline-none"
              placeholder="0.00"
            />
          </div>
          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase block mb-1">Offset 2 (h2)</label>
            <input 
              type="number"
              value={h2}
              onChange={(e) => setH2(e.target.value)}
              className="w-full bg-slate-50 border-none rounded-xl p-4 text-xl font-bold focus:ring-2 focus:ring-[#1E88E5] outline-none"
              placeholder="0.00"
            />
          </div>
        </div>

        <div className="pt-2 flex gap-3">
          <button 
            onClick={() => { setD1(''); setH1(''); setH2(''); }}
            className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-xl font-bold uppercase text-xs tracking-widest"
          >
            {t.reset}
          </button>
          <button 
            onClick={handleSave}
            disabled={areaSqFt <= 0}
            className={`flex-1 py-4 rounded-xl font-bold shadow-lg transition-all active:scale-95 uppercase text-xs tracking-widest ${areaSqFt > 0 ? 'bg-[#1E88E5] text-white' : 'bg-slate-300 text-slate-500'}`}
          >
            {t.save}
          </button>
        </div>
      </div>

      {areaSqFt > 0 && (
        <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFC107] opacity-10 rounded-full translate-x-12 -translate-y-12"></div>
          
          <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-500 mb-2">{t.totalArea}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black text-white">{(areaSqFt / 435.6).toFixed(4)}</span>
            <span className="text-sm font-bold text-[#FFC107] uppercase tracking-wider">{lang === 'en' ? 'Cents' : 'சென்ட்'}</span>
          </div>
          
          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-800 pt-5">
            <div>
              <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Acre</p>
              <p className="text-sm font-black">{(areaSqFt / 43560).toFixed(6)}</p>
            </div>
            <div>
              <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Square Feet</p>
              <p className="text-sm font-black">{areaSqFt.toLocaleString()}</p>
            </div>
          </div>
          <Grid size={80} className="absolute -bottom-6 -left-6 text-white opacity-5 rotate-12" />
        </div>
      )}
    </div>
  );
};

export default FourSideArea;
