
import React, { useState } from 'react';
import { Layers, Plus, Trash2, Save, RotateCcw } from 'lucide-react';
import { Language, HistoryItem } from '../types';
import { TRANSLATIONS, UNITS } from '../constants';

interface Plot {
  id: string;
  name: string;
  sqFt: number;
}

interface MultipleAreaProps {
  lang: Language;
  onBack: () => void;
  onSave: (item: Omit<HistoryItem, 'id' | 'date'>) => void;
}

const MultipleArea: React.FC<MultipleAreaProps> = ({ lang, onSave }) => {
  const [plots, setPlots] = useState<Plot[]>([]);
  const [currentVal, setCurrentVal] = useState('');
  const [currentUnit, setCurrentUnit] = useState('cent');
  const [plotName, setPlotName] = useState('');
  const t = TRANSLATIONS[lang];

  const addPlot = () => {
    const val = parseFloat(currentVal);
    if (isNaN(val) || val <= 0) return;
    
    const unit = UNITS.find(u => u.id === currentUnit);
    const sqFt = val * (unit?.sqFtValue || 1);
    
    setPlots([...plots, { 
      id: Math.random().toString(36).substr(2, 5), 
      name: plotName || `Plot ${plots.length + 1}`, 
      sqFt 
    }]);
    
    setCurrentVal('');
    setPlotName('');
  };

  const removePlot = (id: string) => {
    setPlots(plots.filter(p => p.id !== id));
  };

  const totalSqFt = plots.reduce((sum, p) => sum + p.sqFt, 0);

  const handleSave = () => {
    if (totalSqFt <= 0) return;
    onSave({
      type: 'Combined Plots',
      title: `${plots.length} Areas Combined`,
      result: `${(totalSqFt / 435.6).toFixed(4)} Cents`,
      details: `${plots.length} entries totaling ${totalSqFt.toFixed(2)} Sq.Ft`
    });
    alert(lang === 'en' ? 'Saved' : 'சேமிக்கப்பட்டது');
  };

  return (
    <div className="p-5 space-y-6 animate-in slide-in-from-right duration-300">
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 space-y-4">
        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{lang === 'en' ? 'Add Area to List' : 'பட்டியலில் சேர்க்கவும்'}</h4>
        <div className="grid grid-cols-1 gap-3">
           <input 
            type="text"
            value={plotName}
            onChange={(e) => setPlotName(e.target.value)}
            className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-[#1E88E5] outline-none"
            placeholder={lang === 'en' ? "Plot Description" : "நிலத்தின் விவரம்"}
          />
          <div className="flex gap-2">
            <input 
              type="number"
              value={currentVal}
              onChange={(e) => setCurrentVal(e.target.value)}
              className="flex-1 bg-slate-50 border-none rounded-xl px-4 py-3 text-lg font-bold focus:ring-2 focus:ring-[#1E88E5] outline-none"
              placeholder="0.00"
            />
            <select 
              value={currentUnit}
              onChange={(e) => setCurrentUnit(e.target.value)}
              className="bg-slate-100 text-slate-700 border-none rounded-xl px-3 py-3 font-bold text-xs outline-none"
            >
              {UNITS.map(u => <option key={u.id} value={u.id}>{lang === 'en' ? u.nameEn : u.nameTa}</option>)}
            </select>
            <button 
              onClick={addPlot}
              className="bg-[#1E88E5] text-white p-3 rounded-xl shadow-md hover:bg-blue-700 active:scale-95 transition-all"
            >
              <Plus size={24} />
            </button>
          </div>
        </div>
      </div>

      {plots.length > 0 ? (
        <div className="space-y-4">
          <div className="bg-[#1E88E5] p-6 rounded-2xl text-white shadow-xl flex justify-between items-center relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-[10px] font-black uppercase tracking-widest text-blue-200">{t.totalArea}</p>
              <p className="text-3xl font-black">{(totalSqFt / 435.6).toFixed(4)} <span className="text-sm font-bold opacity-60">Cents</span></p>
              <p className="text-[10px] mt-1 font-bold opacity-50">{totalSqFt.toLocaleString()} Sq.Ft Total</p>
            </div>
            <button onClick={handleSave} className="bg-white/20 p-3 rounded-full hover:bg-white/30 transition-colors z-10 relative">
              <Save size={20} />
            </button>
            <Layers size={80} className="absolute -bottom-6 -right-6 opacity-5 -rotate-12" />
          </div>

          <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
            {plots.map(plot => (
              <div key={plot.id} className="bg-white p-4 rounded-xl border border-slate-100 flex justify-between items-center shadow-sm animate-in fade-in slide-in-from-left-2 group hover:border-blue-200 transition-all">
                <div>
                  <p className="text-xs font-black text-slate-800 uppercase tracking-tighter">{plot.name}</p>
                  <p className="text-sm font-bold text-blue-600">{(plot.sqFt / 435.6).toFixed(2)} Cents</p>
                </div>
                <button onClick={() => removePlot(plot.id)} className="text-slate-300 hover:text-rose-500 transition-colors p-2">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>

          <button 
            onClick={() => setPlots([])}
            className="w-full flex items-center justify-center gap-2 py-4 text-slate-400 text-xs font-black uppercase tracking-[0.2em] hover:text-rose-500 transition-colors"
          >
            <RotateCcw size={14} /> {t.reset}
          </button>
        </div>
      ) : (
        <div className="bg-slate-100/50 p-10 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 opacity-60">
           <Layers size={40} className="mb-4" />
           <p className="text-xs font-bold uppercase tracking-widest text-center">{lang === 'en' ? 'List is empty' : 'பட்டியல் காலியாக உள்ளது'}</p>
           <p className="text-[10px] mt-1">{lang === 'en' ? 'Add multiple plots to get a grand total' : 'மொத்த பரப்பைப் பெற பல நிலங்களைச் சேர்க்கவும்'}</p>
        </div>
      )}
    </div>
  );
};

export default MultipleArea;
