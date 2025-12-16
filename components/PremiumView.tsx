import React from 'react';
import { Check, Star, Lock } from 'lucide-react';

interface PremiumViewProps {
  isPremium: boolean;
  onSubscribe: () => void;
}

const PremiumView: React.FC<PremiumViewProps> = ({ isPremium, onSubscribe }) => {
  return (
    <div className="py-6 space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">AltLig<span className="text-amber-500">PRO</span></h2>
        <p className="text-slate-400 max-w-sm mx-auto">Gerçek taraftarlar için özel içerikler, analizler ve tartışma odaları.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
        {/* Free Plan */}
        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 flex flex-col relative opacity-80 hover:opacity-100 transition-opacity">
          <h3 className="text-xl font-bold text-slate-200 mb-2">Taraftar</h3>
          <div className="text-3xl font-bold text-white mb-6">Ücretsiz</div>
          
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-center gap-3 text-slate-300">
              <Check size={18} className="text-emerald-500" />
              <span>Haberleri Oku</span>
            </li>
            <li className="flex items-center gap-3 text-slate-300">
              <Check size={18} className="text-emerald-500" />
              <span>Canlı Skor Takibi</span>
            </li>
            <li className="flex items-center gap-3 text-slate-300">
              <Check size={18} className="text-emerald-500" />
              <span>Forumu Oku (Yazma Yok)</span>
            </li>
            <li className="flex items-center gap-3 text-slate-500">
              <Lock size={18} />
              <span>Maç Analizleri</span>
            </li>
          </ul>

          <button disabled className="w-full py-3 rounded-xl bg-slate-700 text-slate-400 font-bold text-sm">
            Mevcut Plan
          </button>
        </div>

        {/* Premium Plan */}
        <div className="bg-slate-800 rounded-2xl p-6 border-2 border-amber-500 flex flex-col relative shadow-xl shadow-amber-900/20 transform hover:-translate-y-1 transition-transform">
          <div className="absolute top-0 right-0 bg-amber-500 text-slate-900 text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-lg">
            ÖNERİLEN
          </div>
          
          <h3 className="text-xl font-bold text-amber-400 mb-2">Tribün Lideri</h3>
          <div className="flex items-end gap-1 mb-6">
            <span className="text-4xl font-bold text-white">₺19</span>
            <span className="text-slate-400 text-sm mb-1">/ay</span>
          </div>
          
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-center gap-3 text-slate-200">
              <div className="bg-amber-500/20 p-1 rounded-full">
                <Check size={14} className="text-amber-500" />
              </div>
              <span>Forumda Konu Aç & Yorum Yaz</span>
            </li>
            <li className="flex items-center gap-3 text-slate-200">
              <div className="bg-amber-500/20 p-1 rounded-full">
                <Star size={14} className="text-amber-500" />
              </div>
              <span>Özel Maç Tartışma Odaları</span>
            </li>
            <li className="flex items-center gap-3 text-slate-200">
              <div className="bg-amber-500/20 p-1 rounded-full">
                <Star size={14} className="text-amber-500" />
              </div>
              <span>Reklamsız Deneyim</span>
            </li>
          </ul>

          <button 
            onClick={onSubscribe}
            className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${isPremium ? 'bg-green-600 text-white cursor-default' : 'bg-amber-500 hover:bg-amber-400 text-slate-900'}`}
          >
            {isPremium ? 'Abonelik Aktif' : 'Hemen Başla'}
          </button>
          
          <p className="text-center text-xs text-slate-500 mt-3">Yıllık planda ₺299/yıl</p>
        </div>
      </div>
    </div>
  );
};

export default PremiumView;