
import React, { useState } from 'react';
import { Triangle as TriangleIcon, Save, RotateCcw } from 'lucide-react';
import { Language, HistoryItem } from '../types';
import { TRANSLATIONS, UNITS } from '../constants';

interface TriangleAreaProps {
  lang: Language;
  onBack: () => void;
  onSave: (item: Omit<HistoryItem, 'id' | 'date'>) => void;
}

const TriangleArea: React.FC<TriangleAreaProps> = ({ lang, onSave }) => {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [c, setC] = useState('');
  const t = TRANSLATIONS[lang];

  const sideA = parseFloat(a || '0');
  const sideB = parseFloat(b || '0');
  const sideC = parseFloat(c || '0');

  let areaSqFt = 0;
  let isValid = false;

  if (sideA + sideB > sideC && sideA + sideC > sideB && sideB + sideC > sideA) {
    const s = (sideA + sideB + sideC) / 2;
    areaSqFt = Math.sqrt(s * (s - sideA) * (s - sideB) * (s - sideC));
    isValid = true;
  }

  const handleSave = () => {
    if (!isValid) return;
    onSave({
      type: 'Triangle Area',
      title: `Triangle: ${a}, ${b}, ${c} ft`,
      result: `${(areaSqFt / 435.6).toFixed(4)} Cents`,
      details: `Triangle Sides: ${a}, ${b}, ${c}. Total Area: ${areaSqFt.toFixed(2)} Sq.Ft`
    });
    alert(lang === 'en' ? 'Saved' : 'சேமிக்கப்பட்டது');
  };

  return (
    <div className="p-5 space-y-6 animate-in slide-in-from-right duration-300">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        <div className="flex items-center justify-center py-4">
           <div className="bg-blue-50 p-6 rounded-full relative">
             <TriangleIcon size={64} className="text-blue-600 fill-blue-100" />
           </div>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {['A', 'B', 'C'].map((label, i) => (
            <div key={label}>
              <label className="text-[10px] font-black text-slate-400 uppercase block mb-1">Side {label} ({t.feet})</label>
              <input 
                type="number"
                value={i === 0 ? a : i === 1 ? b : c}
                onChange={(e) => i === 0 ? setA(e.target.value) : i === 1 ? setB(e.target.value) : setC(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-xl p-4 text-xl font-bold focus:ring-2 focus:ring-[#1E88E5] outline-none"
                placeholder="0.00"
              />
            </div>
          ))}
        </div>

        <div className="pt-2 flex gap-3">
          <button 
            onClick={() => { setA(''); setB(''); setC(''); }}
            className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-xl font-bold uppercase text-xs tracking-widest"
          >
            {t.reset}
          </button>
          <button 
            onClick={handleSave}
            disabled={!isValid}
            className={`flex-1 py-4 rounded-xl font-bold shadow-lg transition-all active:scale-95 uppercase text-xs tracking-widest ${isValid ? 'bg-[#1E88E5] text-white' : 'bg-slate-300 text-slate-500 cursor-not-allowed'}`}
          >
             {t.save}
          </button>
        </div>
      </div>

      {isValid && (
        <div className="bg-[#1E88E5] p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-200">{t.totalArea}</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-4xl font-black">{(areaSqFt / 435.6).toFixed(4)}</span>
            <span className="text-sm font-bold opacity-60 uppercase">{lang === 'en' ? 'Cents' : 'சென்ட்'}</span>
          </div>
          <div className="mt-4 pt-4 border-t border-white/10 flex justify-between text-[10px] font-bold uppercase opacity-80">
            <span>{areaSqFt.toFixed(2)} Sq. Ft</span>
            <span>{(areaSqFt / 2400).toFixed(2)} Ground</span>
          </div>
          <TriangleIcon size={120} className="absolute -bottom-10 -right-10 opacity-5 -rotate-12" />
        </div>
      )}
    </div>
  );
};

export default TriangleArea;
