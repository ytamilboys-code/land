
import React, { useState, useEffect } from 'react';
import { Zap, Plus, Trash2, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface CustomUnit {
  id: string;
  name: string;
  sqFt: number;
}

interface CustomConverterProps {
  lang: Language;
  onBack: () => void;
}

const CustomConverter: React.FC<CustomConverterProps> = ({ lang }) => {
  const [customUnits, setCustomUnits] = useState<CustomUnit[]>([]);
  const [newName, setNewName] = useState('');
  const [newSqFt, setNewSqFt] = useState('');
  const [inputVal, setInputVal] = useState('1');
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const saved = localStorage.getItem('custom_units');
    if (saved) setCustomUnits(JSON.parse(saved));
  }, []);

  const addCustomUnit = () => {
    if (!newName || !newSqFt) return;
    const unit = { id: Date.now().toString(), name: newName, sqFt: parseFloat(newSqFt) };
    const updated = [...customUnits, unit];
    setCustomUnits(updated);
    localStorage.setItem('custom_units', JSON.stringify(updated));
    setNewName('');
    setNewSqFt('');
  };

  const removeUnit = (id: string) => {
    const updated = customUnits.filter(u => u.id !== id);
    setCustomUnits(updated);
    localStorage.setItem('custom_units', JSON.stringify(updated));
  };

  const baseVal = parseFloat(inputVal) || 0;

  return (
    <div className="p-5 space-y-6 animate-in slide-in-from-right duration-300">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{lang === 'en' ? 'Add New Custom Unit' : 'புதிய அலகு சேர்க்கவும்'}</h4>
        <div className="grid grid-cols-2 gap-3">
           <div className="space-y-1">
             <label className="text-[9px] font-bold text-slate-400 uppercase px-1">Unit Name</label>
             <input 
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-[#1E88E5] outline-none"
              placeholder="e.g. Kuli"
            />
           </div>
           <div className="space-y-1">
             <label className="text-[9px] font-bold text-slate-400 uppercase px-1">Sq. Ft Value</label>
             <input 
              type="number"
              value={newSqFt}
              onChange={(e) => setNewSqFt(e.target.value)}
              className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-[#1E88E5] outline-none"
              placeholder="576"
            />
           </div>
        </div>
        <button 
          onClick={addCustomUnit}
          className="w-full bg-[#1E88E5] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-md uppercase text-xs tracking-widest active:scale-[0.98] transition-all"
        >
          <Plus size={18} /> {lang === 'en' ? 'Create Unit' : 'அலகு உருவாக்கு'}
        </button>
      </div>

      <div className="bg-slate-100 p-5 rounded-2xl border border-slate-200">
          <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 tracking-wider">Converter Input (Square Feet)</label>
          <div className="relative">
            <input 
              type="number"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="w-full bg-white border-none rounded-2xl p-4 text-2xl font-black text-blue-700 shadow-inner focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 font-bold text-xs uppercase">Sq.Ft</div>
          </div>
      </div>

      <div className="space-y-3">
        {customUnits.length > 0 ? (
          customUnits.map(unit => (
            <div key={unit.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-[#FFC107] transition-all">
              <div className="flex items-center gap-4">
                <div className="bg-amber-100 text-[#FFC107] p-3 rounded-xl shadow-inner">
                  <Zap size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{unit.name}</p>
                  <p className="text-2xl font-black text-slate-800">
                    {(baseVal / unit.sqFt).toLocaleString(undefined, { maximumFractionDigits: 4 })}
                  </p>
                </div>
              </div>
              <button onClick={() => removeUnit(unit.id)} className="text-slate-200 hover:text-rose-500 p-3 transition-colors">
                <Trash2 size={20} />
              </button>
            </div>
          ))
        ) : (
          <div className="py-10 text-center space-y-2 opacity-30 grayscale">
            <Zap size={48} className="mx-auto text-slate-400" />
            <p className="text-[10px] font-bold uppercase tracking-widest">No custom units defined</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomConverter;
