
import React, { useState } from 'react';
import { Languages, ShieldCheck, Info, MessageSquare, Star, Share2, Crown, Check, ExternalLink, ChevronDown, ChevronUp, FileText, Code2, Terminal, MonitorCheck, X, PlayCircle } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface SettingsProps {
  lang: Language;
  setLang: (l: Language) => void;
  onBack: () => void;
  isPremium: boolean;
  onTogglePremium: () => void;
}

const PrivacyModal: React.FC<{ lang: Language; onClose: () => void }> = ({ lang, onClose }) => (
  <div className="fixed inset-0 z-[120] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
    <div className="bg-white w-full max-w-sm rounded-t-[2rem] sm:rounded-[2rem] max-h-[80vh] flex flex-col overflow-hidden animate-in slide-in-from-bottom duration-300">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <h3 className="font-black text-slate-800 uppercase tracking-widest">{lang === 'ta' ? 'தனியுரிமைக் கொள்கை' : 'Privacy Policy'}</h3>
        <button onClick={onClose} className="p-2 bg-slate-50 rounded-full text-slate-400"><X size={20} /></button>
      </div>
      <div className="flex-1 overflow-y-auto p-6 space-y-4 text-sm text-slate-600 leading-relaxed font-tamil">
        <p className="font-bold">{lang === 'ta' ? 'கடைசியாக புதுப்பிக்கப்பட்டது: மார்ச் 2025' : 'Last Updated: March 2025'}</p>
        <p>
          {lang === 'ta' ? 
            'இந்தச் செயலி உங்கள் நில அளவீடுகளைக் கணக்கிட மட்டுமே உதவுகிறது. நாங்கள் உங்கள் தனிப்பட்ட தரவைச் சேகரிப்பதில்லை. விளம்பரங்களைக் காட்ட Google AdMob பயன்படுத்தப்படுகிறது.' : 
            'This application helps calculate land area. We do not collect personal identification data. Google AdMob is used for advertisements.'}
        </p>
        <h4 className="font-black text-slate-800 uppercase text-xs">{lang === 'ta' ? 'விளம்பரத் தகவல்' : 'Advertisements'}</h4>
        <p>
          {lang === 'ta' ? 
            'AdMob மூலம் காட்டப்படும் விளம்பரங்கள் உங்கள் விருப்பங்களுக்கு ஏற்ப இருக்கலாம். பிரீமியம் மூலம் இவற்றைப் தவிர்க்கலாம்.' : 
            'Ads shown via AdMob may be personalized. You can opt-out by upgrading to Premium.'}
        </p>
        <h4 className="font-black text-slate-800 uppercase text-xs">{lang === 'ta' ? 'தொடர்புக்கு' : 'Contact'}</h4>
        <p>support@landcalculator.in</p>
      </div>
      <div className="p-6 bg-slate-50">
        <button onClick={onClose} className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold uppercase text-xs tracking-widest">
          {lang === 'ta' ? 'மூடுக' : 'Close'}
        </button>
      </div>
    </div>
  </div>
);

const Settings: React.FC<SettingsProps> = ({ lang, setLang, isPremium, onTogglePremium }) => {
  const [showAppInfo, setShowAppInfo] = useState(false);
  const [showDevInfo, setShowDevInfo] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const t = TRANSLATIONS[lang];

  const handleShare = async () => {
    const shareData = {
      title: 'நில அளவீடு - Land Area Calculator',
      text: 'இந்திய நில அளவீடு செயலி - இலவசமாகப் பதிவிறக்கவும்!',
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        alert('Sharing not supported on this device.');
      }
    } catch (err) {}
  };

  return (
    <div className="p-5 space-y-6 animate-in slide-in-from-right duration-300 pb-24 font-tamil">
      {showPrivacy && <PrivacyModal lang={lang} onClose={() => setShowPrivacy(false)} />}
      
      {/* Premium Banner */}
      <div 
        onClick={onTogglePremium}
        className={`p-6 rounded-2xl text-white shadow-xl relative overflow-hidden group cursor-pointer transition-all ${isPremium ? 'bg-gradient-to-r from-blue-600 to-emerald-600 border-2 border-amber-400' : 'bg-gradient-to-r from-blue-700 to-blue-900'}`}
      >
        <div className="relative z-10">
          <h3 className="text-lg font-black flex items-center gap-2">
            {isPremium ? <Check size={22} className="text-amber-400" /> : <Crown size={22} className="text-white animate-bounce" />}
            {isPremium ? (lang === 'en' ? 'Premium Active' : 'பிரீமியம் தயார்') : t.premium}
          </h3>
          <p className="text-blue-100 text-xs font-bold mt-1 opacity-90">
            {isPremium ? (lang === 'en' ? 'Ads Removed • All Tools Unlocked' : 'விளம்பரங்கள் இல்லை • கருவிகள் தயார்') : (lang === 'en' ? 'Remove Ads • Advanced Tools' : 'விளம்பரங்களை அகற்ற • மேம்பட்ட கருவிகள்')}
          </p>
        </div>
        {!isPremium && <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-10 -translate-y-10 group-hover:scale-125 transition-transform"></div>}
      </div>

      <div className="space-y-2">
        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2 mb-2">
          {lang === 'ta' ? 'அமைப்புகள்' : 'Preferences'}
        </h4>
        <button 
          onClick={() => setLang(lang === Language.EN ? Language.TA : Language.EN)}
          className="w-full bg-white p-4 rounded-xl border border-slate-100 flex items-center justify-between shadow-sm active:bg-slate-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 text-blue-700 p-2 rounded-lg">
              <Languages size={18} />
            </div>
            <span className="font-black text-slate-700">{lang === 'en' ? 'App Language' : 'செயலி மொழி'}</span>
          </div>
          <span className="text-blue-700 font-black text-xs uppercase">{lang === 'en' ? 'English' : 'தமிழ்'}</span>
        </button>
      </div>

      <div className="space-y-2">
        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2 mb-2">
          {lang === 'ta' ? 'டெவலப்பர் தகவல்' : 'Developer Info'}
        </h4>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <button 
            onClick={() => setShowAppInfo(!showAppInfo)}
            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors text-left"
          >
            <div className="flex items-center gap-3">
              <div className="bg-emerald-50 text-emerald-700 p-2 rounded-lg">
                <FileText size={18} />
              </div>
              <span className="font-black text-slate-700 text-sm">{lang === 'en' ? 'AdMob Integration' : 'விளம்பரத் தகவல் (AdMob)'}</span>
            </div>
            {showAppInfo ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          
          {showAppInfo && (
            <div className="p-4 bg-slate-900 text-emerald-400 text-[10px] font-mono space-y-3 border-t border-slate-800 animate-in slide-in-from-top duration-300">
              <div className="bg-emerald-400/10 p-3 rounded-lg border border-emerald-400/20 mb-4 font-tamil">
                <p className="font-black mb-2 uppercase text-emerald-300 border-b border-emerald-400/20 pb-1">{t.test_id_title}</p>
                <div className="space-y-2 font-mono">
                  <div>
                    <p className="text-emerald-500/60 text-[8px] uppercase">{t.app_id_label}</p>
                    <p className="break-all">ca-app-pub-7039173584093169~2391607384</p>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    <div>
                      <p className="text-emerald-500/60 text-[8px] uppercase">{t.banner_id_label}</p>
                      <p className="break-all">ca-app-pub-7039173584093169/1031080792</p>
                    </div>
                    <div>
                      <p className="text-emerald-500/60 text-[8px] uppercase">{t.interstitial_id_label}</p>
                      <p className="break-all">ca-app-pub-7039173584093169/5871687397</p>
                    </div>
                    <div>
                      <p className="text-emerald-500/60 text-[8px] uppercase">{t.rewarded_id_label}</p>
                      <p className="break-all">ca-app-pub-7039173584093169/1945525450</p>
                    </div>
                    <div>
                      <p className="text-emerald-500/60 text-[8px] uppercase">{t.app_open_id_label}</p>
                      <p className="break-all">ca-app-pub-7039173584093169/6259356742</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-slate-500 mb-1"># AndroidManifest.xml</p>
                <div className="bg-black/30 p-2 rounded">
                  <p className="text-blue-300">&lt;meta-data</p>
                  <p className="pl-4">android:name="com.google.android.gms.ads.APPLICATION_ID"</p>
                  <p className="pl-4">android:value="ca-app-pub-7039173584093169~2391607384" /&gt;</p>
                </div>
              </div>
            </div>
          )}

          <button 
            onClick={() => setShowDevInfo(!showDevInfo)}
            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors text-left border-t border-slate-100"
          >
            <div className="flex items-center gap-3">
              <div className="bg-indigo-50 text-indigo-700 p-2 rounded-lg">
                <Terminal size={18} />
              </div>
              <span className="font-black text-slate-700 text-sm">{lang === 'en' ? 'Kotlin Startup' : 'கோட் ஸ்னிப்பட் (Kotlin)'}</span>
            </div>
            {showDevInfo ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {showDevInfo && (
            <div className="p-4 bg-slate-950 text-indigo-300 text-[10px] font-mono space-y-3 border-t border-slate-900 animate-in slide-in-from-top duration-300">
              <div>
                <p className="text-slate-500">// MainActivity.kt</p>
                <p><span className="text-pink-400">import</span> com.google.android.gms.ads.MobileAds</p>
                <p className="mt-2 text-pink-400">override fun <span className="text-emerald-400">onCreate</span>(...) {'{'}</p>
                <p className="pl-4">super.onCreate(...)</p>
                <p className="pl-4 mt-1 text-emerald-400">// Initialize AdMob</p>
                <p className="pl-4 text-emerald-400">MobileAds.initialize(this)</p>
                <p>{'}'}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2 mb-2">
          {lang === 'ta' ? 'ஆதரவு' : 'Support'}
        </h4>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 divide-y divide-slate-100 overflow-hidden">
          <button onClick={handleShare} className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors text-left">
            <div className="flex items-center gap-3">
              <div className="bg-blue-50 text-blue-700 p-2 rounded-lg">
                <Share2 size={18} />
              </div>
              <span className="font-black text-slate-700 text-sm">{lang === 'en' ? 'Share App' : 'செயலியை பகிரவும்'}</span>
            </div>
          </button>
          <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors text-left">
            <div className="flex items-center gap-3">
              <div className="bg-amber-50 text-amber-600 p-2 rounded-lg">
                <Star size={18} />
              </div>
              <span className="font-black text-slate-700 text-sm">{lang === 'en' ? 'Rate Us' : 'மதிப்பிடு'}</span>
            </div>
            <ExternalLink size={14} className="text-slate-300" />
          </button>
          <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors text-left">
            <div className="flex items-center gap-3">
              <div className="bg-blue-50 text-blue-600 p-2 rounded-lg">
                <MessageSquare size={18} />
              </div>
              <span className="font-black text-slate-700 text-sm">{lang === 'en' ? 'Feedback' : 'கருத்து தெரிவிக்க'}</span>
            </div>
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2 mb-2">
          {lang === 'ta' ? 'சட்ட ரீதியானவை' : 'Legal'}
        </h4>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 divide-y divide-slate-100 overflow-hidden">
          <button 
            onClick={() => setShowPrivacy(true)}
            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors text-left"
          >
            <div className="flex items-center gap-3">
              <div className="bg-slate-50 text-rose-500 p-2 rounded-lg">
                <ShieldCheck size={18} />
              </div>
              <span className="font-black text-slate-700 text-sm">{lang === 'en' ? 'Privacy Policy' : 'தனியுரிமைக் கொள்கை'}</span>
            </div>
          </button>
        </div>
      </div>

      <div className="pt-8 text-center space-y-4 opacity-60">
        <div className="flex items-center justify-center gap-4 grayscale scale-90">
           <div className="flex flex-col items-center">
             <div className="bg-blue-700 w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-[10px] shadow-sm">AD</div>
             <span className="text-[8px] mt-1 font-bold">AdMob</span>
           </div>
           <div className="flex flex-col items-center">
             <div className="bg-orange-700 w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-[10px] shadow-sm">FB</div>
             <span className="text-[8px] mt-1 font-bold">Firebase</span>
           </div>
           <div className="flex flex-col items-center">
             <div className="bg-emerald-700 w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-[10px] shadow-sm">GA</div>
             <span className="text-[8px] mt-1 font-bold">Analytics</span>
           </div>
        </div>
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Proudly Made for India</p>
      </div>
    </div>
  );
};

export default Settings;
