import React, { useState, useMemo } from 'react';
import { ArrowLeftRight, Copy, Share2 } from 'lucide-react';
import { Language } from '../types';
import { UNITS, TRANSLATIONS } from '../constants';

interface ConverterProps {
  lang: Language;
  onBack: () => void;
}

const Converter: React.FC<ConverterProps> = ({ lang }) => {
  const [value, setValue] = useState<string>('1');
  const [fromUnitId, setFromUnitId] = useState<string>('acre');
  const t = TRANSLATIONS[lang];

  const baseSqFt = useMemo(() => {
    const unit = UNITS.find(u => u.id === fromUnitId);
    const num = parseFloat(value) || 0;
    return num * (unit?.sqFtValue || 0);
  }, [value, fromUnitId]);

  const copyResults = () => {
    const text = UNITS.map(u => {
      const val = (baseSqFt / u.sqFtValue).toFixed(4);
      return `${u[lang === Language.EN ? 'nameEn' : 'nameTa']}: ${val}`;
    }).join('\n');
    navigator.clipboard.writeText(text);
    alert(t.copied);
  };

  return (
    <div className="p-5 space-y-5 animate-in slide-in-from-right duration-300 font-tamil">
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
          {t.inputArea}
        </label>
        <div className="flex gap-2">
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="flex-1 bg-slate-50 border-none rounded-xl px-4 py-3 text-lg font-bold text-blue-700 focus:ring-2 focus:ring-[#1E88E5]"
            placeholder="0.00"
          />
          <select
            value={fromUnitId}
            onChange={(e) => setFromUnitId(e.target.value)}
            className="bg-[#1E88E5] text-white border-none rounded-xl px-4 py-3 font-semibold focus:ring-2 focus:ring-blue-700 outline-none"
          >
            {UNITS.map(u => (
              <option key={u.id} value={u.id}>
                {lang === Language.EN ? u.nameEn : u.nameTa}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex justify-between items-center px-2">
        <h3 className="font-bold text-slate-600 flex items-center gap-2">
          <ArrowLeftRight size={18} /> {t.result}
        </h3>
        <button onClick={copyResults} className="text-blue-600 p-2 hover:bg-blue-50 rounded-full transition-colors">
          <Copy size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {UNITS.map(u => (
          <div key={u.id} className="bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between shadow-sm border-l-4 border-l-blue-100 hover:border-l-[#FFC107] transition-all">
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">{lang === Language.EN ? u.nameEn : u.nameTa}</p>
              <p className="text-lg font-bold text-slate-800">
                {(baseSqFt / u.sqFtValue).toLocaleString(undefined, { maximumFractionDigits: 4 })}
              </p>
            </div>
            {u.id === fromUnitId && (
              <div className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase">
                {t.source}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Converter;