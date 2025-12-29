import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, Bot, Loader2, Info } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface AiChatProps {
  lang: Language;
  onBack: () => void;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const AiChat: React.FC<AiChatProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: lang === 'en' 
        ? "Welcome! I am your AI Land Expert. I can help with conversions, state-specific units like Cent, Kuli, or Bigha, and area calculation formulas. How can I assist you today?" 
        : "வரவேற்கிறோம்! நான் உங்கள் AI நில நிபுணர். சென்ட், குழி அல்லது பிகா போன்ற மாநில அலகுகள் மற்றும் பரப்பளவு கணக்கீட்டு சூத்திரங்களுக்கு நான் உதவ முடியும். நான் உங்களுக்கு இன்று எப்படி உதவட்டும்?"
    }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: `You are an elite Indian Land Measurement expert for the "Land Area Calculator - India" app.
          App Description Context: Simple and powerful tool for landowners, surveyors, real estate agents, and engineers.
          Special expertise: Tamil Nadu units (Cent, Ground, Kuli, Ma), Kerala, Karnataka, and North Indian units (Guntha, Bigha, etc.).
          Key formulas you know:
          - Rectangle: L * W
          - Triangle: Heron's Formula (sqrt(s*(s-a)*(s-b)*(s-c)))
          - Irregular Quadrilateral: 0.5 * diagonal * (h1 + h2)
          - 1 Acre = 100 Cents = 43,560 Sq.Ft
          - 1 Cent = 435.6 Sq.Ft
          - 1 Ground = 2,400 Sq.Ft
          - 1 Ma = 100 Kuli = 57,600 Sq.Ft
          - 1 Kuli = 576 Sq.Ft
          
          Instructions:
          - Provide accurate conversions and clear mathematical explanations.
          - Respond in the language of the query (English or Tamil).
          - Be concise for a mobile user.
          - Use bullet points for structured data.
          - Current app language context: ${lang}.`
        }
      });

      const aiText = response.text || (lang === 'en' ? "I'm sorry, I encountered an error. Please try again." : "மன்னிக்கவும், பிழை ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்.");
      setMessages(prev => [...prev, { role: 'assistant', content: aiText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: lang === 'en' ? "Error connecting to AI. Please check your internet connection." : "AI உடன் இணைப்பதில் பிழை. இணைய இணைப்பைச் சரிபார்க்கவும்." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] animate-in slide-in-from-bottom duration-300 font-tamil">
      <div className="bg-blue-50 p-3 flex items-center gap-2 border-b border-blue-100">
        <Info size={14} className="text-blue-500 shrink-0" />
        <p className="text-[10px] font-medium text-blue-700">
          {lang === 'en' ? 'Ask about Cent, Acre, Kuli, Ma or calculation formulas.' : 'சென்ட், ஏக்கர், குழி, மா அல்லது சூத்திரங்கள் பற்றி கேளுங்கள்.'}
        </p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[88%] flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-sm ${m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-blue-600'}`}>
                {m.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`p-4 rounded-2xl text-sm shadow-sm ${m.role === 'user' ? 'bg-[#1E88E5] text-white rounded-tr-none shadow-blue-200' : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none font-medium'}`}>
                {m.content}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
             <div className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center gap-3 text-slate-400 text-xs font-bold uppercase tracking-widest shadow-sm">
               <Loader2 size={16} className="animate-spin text-blue-500" />
               {t.thinking}
             </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      <div className="p-4 bg-white border-t border-slate-100 flex gap-2 items-center shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          className="flex-1 bg-slate-50 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-[#1E88E5] text-sm outline-none font-medium"
          placeholder={lang === 'en' ? "Ask about land units..." : "நில அலகுகள் பற்றி கேளுங்கள்..."}
        />
        <button 
          onClick={handleSend}
          disabled={loading}
          className="bg-[#1E88E5] text-white p-4 rounded-2xl shadow-lg hover:bg-blue-700 active:scale-90 transition-all disabled:bg-slate-300 disabled:shadow-none"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};

export default AiChat;