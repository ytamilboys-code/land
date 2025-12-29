
import React from 'react';
import { Table as TableIcon, Bookmark, MapPin } from 'lucide-react';
import { Language } from '../types';
import { UNITS, TRANSLATIONS } from '../constants';

interface UnitTableProps {
  lang: Language;
  onBack: () => void;
}

const UnitTable: React.FC<UnitTableProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  // Separate standard and regional units
  const standardUnits = UNITS.filter(u => !['kuli', 'ma', 'guntha', 'bigha'].includes(u.id));
  const regionalUnits = UNITS.filter(u => ['kuli', 'ma', 'guntha', 'bigha'].includes(u.id));

  return (
    <div className="p-5 animate-in slide-in-from-right duration-300 pb-20">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-6">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-5 text-white">
          <h3 className="font-black flex items-center gap-2 uppercase tracking-widest text-sm">
            <TableIcon size={18} className="text-[#FFC107]" /> {lang === 'en' ? 'Standard Units' : 'பொதுவான அலகுகள்'}
          </h3>
          <p className="text-blue-100 text-[10px] mt-1 font-bold uppercase tracking-tight opacity-80">Universal Land Measurement Table</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-400 border-b border-slate-100">
              <tr>
                <th className="p-4 font-black uppercase text-[10px] tracking-widest">Unit Name</th>
                <th className="p-4 font-black uppercase text-[10px] tracking-widest">Sq. Feet</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {standardUnits.map(u => (
                <tr key={u.id} className="hover:bg-blue-50/30 transition-colors">
                  <td className="p-4">
                    <p className="font-black text-slate-800 text-xs uppercase">{u.nameEn}</p>
                    <p className="text-[10px] text-slate-400 font-bold">{u.nameTa}</p>
                  </td>
                  <td className="p-4 font-mono font-black text-[#1E88E5]">
                    {u.sqFtValue.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden mb-8">
        <div className="bg-gradient-to-r from-slate-700 to-slate-800 p-5 text-white">
          <h3 className="font-black flex items-center gap-2 uppercase tracking-widest text-sm">
            <MapPin size={18} className="text-[#FFC107]" /> {lang === 'en' ? 'Regional (South/North)' : 'மாநில அலகுகள்'}
          </h3>
          <p className="text-slate-300 text-[10px] mt-1 font-bold uppercase tracking-tight opacity-80">State-wise Specific Land Units</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-400 border-b border-slate-100">
              <tr>
                <th className="p-4 font-black uppercase text-[10px] tracking-widest">Unit Name</th>
                <th className="p-4 font-black uppercase text-[10px] tracking-widest">Sq. Feet</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {regionalUnits.map(u => (
                <tr key={u.id} className="hover:bg-amber-50/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <p className="font-black text-slate-800 text-xs uppercase">{u.nameEn}</p>
                      {u.id.includes('TN') || ['ma', 'kuli'].includes(u.id) ? (
                        <span className="bg-amber-100 text-amber-700 text-[8px] font-black px-1 rounded uppercase">TN</span>
                      ) : null}
                    </div>
                    <p className="text-[10px] text-slate-400 font-bold">{u.nameTa}</p>
                  </td>
                  <td className="p-4 font-mono font-black text-amber-600">
                    {u.sqFtValue.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4 space-y-4">
        <div className="flex items-center gap-2 px-2 text-[#FFC107]">
          <Bookmark size={16} fill="currentColor" />
          <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.25em]">Quick Calculations</h4>
        </div>
        <div className="grid grid-cols-1 gap-3">
          {[
            { a: '1 Acre', b: '100 Cents' },
            { a: '1 Acre', b: '43,560 Sq.Ft' },
            { a: '1 Cent', b: '435.6 Sq.Ft' },
            { a: '1 Ground', b: '2,400 Sq.Ft' },
            { a: '1 Hectare', b: '2.47 Acres' },
            { a: '1 Are', b: '1,076.39 Sq.Ft' },
            { a: '1 Kuli (TN)', b: '576 Sq.Ft' },
            { a: '1 Ma (TN)', b: '100 Kuli' }
          ].map((rel, i) => (
            <div key={i} className="bg-white px-5 py-4 rounded-2xl border border-slate-100 flex justify-between items-center shadow-sm hover:border-blue-100 transition-colors">
              <span className="font-black text-slate-800 text-xs uppercase tracking-tight">{rel.a}</span>
              <div className="h-px bg-slate-100 flex-1 mx-4"></div>
              <span className="font-black text-blue-600 text-sm">{rel.b}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UnitTable;
