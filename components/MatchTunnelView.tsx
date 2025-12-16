import React, { useState, useEffect, useRef } from 'react';
import { Send, ArrowLeft, Users, Shield, Bot, MoreVertical, Activity, BarChart2, MessageCircle, Info, Clock, Flag, User, Loader2, AlertTriangle } from 'lucide-react';
import { Match } from '../types';
import { moderateContent } from '../services/botService';

interface MatchTunnelViewProps {
  match: Match;
  onBack: () => void;
  isPremium: boolean;
}

interface ChatMessage {
  id: number;
  user: string;
  text: string;
  time: string;
  isSelf?: boolean;
  isBot?: boolean;
  teamColor?: string;
}

interface MatchEvent {
  id: number;
  minute: number | string;
  type: 'GOAL' | 'CARD' | 'SUB' | 'WHISTLE' | 'COMMENT';
  text: string;
  team?: 'home' | 'away';
  detail?: string;
}

const MatchTunnelView: React.FC<MatchTunnelViewProps> = ({ match, onBack, isPremium }) => {
  const [activeTab, setActiveTab] = useState<'FEED' | 'CHAT' | 'STATS' | 'LINEUPS'>('FEED');
  
  // --- CHAT LOGIC ---
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, user: 'MatchBot', text: 'Tünele hoşgeldiniz! Maç heyecanını burada yaşayın.', time: 'Sistem', isBot: true },
    { id: 2, user: 'taraftar_41', text: 'Hadi bakalım vira bismillah!', time: 'Başlangıç', teamColor: 'home' },
  ]);
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [moderationError, setModerationError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeTab === 'CHAT') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, activeTab]);

  useEffect(() => {
    if (match.status !== 'FINISHED') {
      const timer = setInterval(() => {
        const randomMsgs = ["Gol geliyor gol!", "Hoca kart nerde?!", "Çok kaçırdık...", "Defans uyuma!"];
        const newMessage: ChatMessage = {
          id: Date.now(),
          user: `kullanici_${Math.floor(Math.random() * 999)}`,
          text: randomMsgs[Math.floor(Math.random() * randomMsgs.length)],
          time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
          teamColor: Math.random() > 0.5 ? 'home' : 'away'
        };
        setMessages(prev => [...prev, newMessage]);
      }, 8000);
      return () => clearInterval(timer);
    }
  }, [match.status]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isSending) return;

    setIsSending(true);
    setModerationError(null);

    // AI Bot Moderation Check
    const moderation = await moderateContent(inputText, 'CHAT');

    if (!moderation.allowed) {
      setModerationError(moderation.reason || "Bu mesaj topluluk kurallarına aykırıdır.");
      setIsSending(false);
      return;
    }

    setMessages(prev => [...prev, {
      id: Date.now(),
      user: 'Ben',
      text: inputText,
      time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
      isSelf: true
    }]);
    setInputText('');
    setIsSending(false);
  };

  // --- LIVE FEED LOGIC ---
  const [events, setEvents] = useState<MatchEvent[]>([
    { id: 1, minute: 1, type: 'WHISTLE', text: 'Maç Başladı', detail: 'İlk düdük çaldı.' },
    { id: 2, minute: 12, type: 'COMMENT', text: 'Kocaelispor sağ kanattan etkili geliyor.', team: 'home' },
    { id: 3, minute: 24, type: 'CARD', text: 'Sarı Kart', detail: 'Ahmet (Sakaryaspor)', team: 'away' },
    { id: 4, minute: 35, type: 'COMMENT', text: 'Oyun bu dakikalarda orta sahaya sıkıştı.' },
  ]);

  // Simulate incoming events
  useEffect(() => {
    if (match.status === 'LIVE') {
       const timer = setInterval(() => {
          const newEvent: MatchEvent = {
            id: Date.now(),
            minute: match.minute ? match.minute + 1 : 45,
            type: 'COMMENT',
            text: 'Gelişen atakta top kalecide kaldı.',
            team: Math.random() > 0.5 ? 'home' : 'away'
          };
          setEvents(prev => [newEvent, ...prev]);
       }, 15000);
       return () => clearInterval(timer);
    }
  }, [match.status, match.minute]);


  // --- SUB-COMPONENTS ---
  
  const TabButton = ({ id, label, icon: Icon }: any) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex-1 py-3 flex flex-col items-center justify-center gap-1 text-[10px] font-bold uppercase tracking-wider transition-colors border-b-2 ${
        activeTab === id 
          ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5' 
          : 'border-transparent text-slate-500 hover:text-slate-300'
      }`}
    >
      <Icon size={18} />
      {label}
    </button>
  );

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] md:h-[650px] bg-slate-950 md:border md:border-slate-800 md:rounded-xl overflow-hidden relative shadow-2xl">
      {/* 1. Tunnel Header (Scoreboard) */}
      <div className="bg-slate-900 border-b border-slate-800 pb-2 relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-full bg-emerald-900/20 blur-3xl pointer-events-none"></div>

        {/* Top Nav */}
        <div className="flex items-center justify-between p-4 relative z-10">
          <button onClick={onBack} className="p-2 bg-slate-800 hover:bg-slate-700 rounded-full text-slate-400 hover:text-white transition-colors">
            <ArrowLeft size={18} />
          </button>
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-500 tracking-widest uppercase">
            <Activity size={12} className="animate-pulse" />
            Canlı Tünel
          </div>
          <button className="p-2 text-slate-400 hover:text-white"><MoreVertical size={18} /></button>
        </div>

        {/* Score Board */}
        <div className="flex items-center justify-between px-6 md:px-12 pb-4 relative z-10">
          <div className="flex flex-col items-center gap-2 w-1/3">
            <img src={match.homeTeam.logo} alt={match.homeTeam.name} className="w-16 h-16 object-contain drop-shadow-lg" />
            <span className="text-sm font-bold text-center text-slate-100 leading-tight">{match.homeTeam.name}</span>
          </div>
          
          <div className="flex flex-col items-center justify-center w-1/3">
            <div className="text-4xl md:text-5xl font-black text-white font-mono tracking-tighter flex items-center gap-2">
              <span>{match.homeScore ?? 0}</span>
              <span className="text-slate-600 text-2xl">-</span>
              <span>{match.awayScore ?? 0}</span>
            </div>
            {match.status === 'LIVE' ? (
              <div className="mt-2 px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full animate-pulse">
                {match.minute}'
              </div>
            ) : (
              <div className="mt-2 px-3 py-1 bg-slate-800 text-slate-400 text-xs font-bold rounded-full">
                {match.status === 'FINISHED' ? 'MS' : new Date(match.date).toLocaleTimeString('tr-TR', {hour:'2-digit', minute:'2-digit'})}
              </div>
            )}
          </div>

          <div className="flex flex-col items-center gap-2 w-1/3">
            <img src={match.awayTeam.logo} alt={match.awayTeam.name} className="w-16 h-16 object-contain drop-shadow-lg" />
            <span className="text-sm font-bold text-center text-slate-100 leading-tight">{match.awayTeam.name}</span>
          </div>
        </div>
      </div>

      {/* 2. Navigation Tabs */}
      <div className="flex bg-slate-900 border-b border-slate-800">
        <TabButton id="FEED" label="Canlı Akış" icon={Activity} />
        <TabButton id="CHAT" label="Tribün" icon={MessageCircle} />
        <TabButton id="STATS" label="İstatistik" icon={BarChart2} />
        <TabButton id="LINEUPS" label="Kadrolar" icon={Users} />
      </div>

      {/* 3. Content Area */}
      <div className="flex-1 bg-slate-950 overflow-y-auto relative">
        
        {/* TAB: FEED */}
        {activeTab === 'FEED' && (
          <div className="p-4 space-y-6 relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-800"></div>
            {events.map((event) => (
              <div key={event.id} className="relative pl-10 flex flex-col gap-1 group">
                {/* Timeline Dot */}
                <div className={`absolute left-[20px] -translate-x-1/2 w-3 h-3 rounded-full border-2 border-slate-950 z-10 ${
                  event.type === 'GOAL' ? 'bg-amber-500 w-4 h-4' : 
                  event.type === 'CARD' ? 'bg-red-500' :
                  event.type === 'WHISTLE' ? 'bg-emerald-500' : 'bg-slate-600'
                }`}></div>
                
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-emerald-500">{event.minute}'</span>
                  <span className={`text-xs font-bold uppercase px-2 py-0.5 rounded ${
                    event.type === 'GOAL' ? 'bg-amber-500/20 text-amber-500' :
                    event.type === 'CARD' ? 'bg-red-500/20 text-red-500' :
                    'bg-slate-800 text-slate-400'
                  }`}>
                    {event.type === 'COMMENT' ? 'ANLATIM' : event.type === 'WHISTLE' ? 'DÜDÜK' : event.type}
                  </span>
                </div>
                
                <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <p className="text-sm text-slate-200">{event.text}</p>
                  {event.detail && <p className="text-xs text-slate-500 mt-1">{event.detail}</p>}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB: CHAT (Tribün) */}
        {activeTab === 'CHAT' && (
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.isSelf ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-2 ${
                    msg.isSelf 
                      ? 'bg-emerald-600 text-white rounded-br-none' 
                      : msg.isBot
                        ? 'bg-slate-900 border border-emerald-500/20 text-emerald-400/80 w-full text-center text-xs py-2'
                        : 'bg-slate-900 text-slate-300 rounded-bl-none border border-slate-800'
                  }`}>
                    {!msg.isSelf && !msg.isBot && (
                      <div className={`text-[10px] font-bold mb-0.5 uppercase tracking-wide ${msg.teamColor === 'home' ? 'text-green-400' : 'text-blue-400'}`}>
                        {msg.user}
                      </div>
                    )}
                    <p className="text-sm">{msg.text}</p>
                    {!msg.isBot && <span className="text-[9px] block text-right mt-1 opacity-50">{msg.time}</span>}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
            
            {/* Moderation Error Alert */}
            {moderationError && (
              <div className="mx-3 mb-2 p-2 bg-red-500/10 border border-red-500/50 rounded-lg flex items-center gap-2 text-red-200 text-xs animate-in fade-in slide-in-from-bottom-2">
                <AlertTriangle size={14} className="text-red-500 flex-shrink-0" />
                <span>{moderationError}</span>
              </div>
            )}

            <div className="p-3 bg-slate-900 border-t border-slate-800">
              {isPremium ? (
                <form onSubmit={handleSend} className="flex gap-2">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => {
                      setInputText(e.target.value);
                      if (moderationError) setModerationError(null);
                    }}
                    placeholder="Tribüne yaz..."
                    disabled={isSending}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-full px-4 py-3 text-sm focus:outline-none focus:border-emerald-500 transition-colors text-white placeholder-slate-600 disabled:opacity-50"
                  />
                  <button 
                    type="submit" 
                    disabled={!inputText.trim() || isSending} 
                    className="w-11 h-11 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700 disabled:text-slate-500 rounded-full flex items-center justify-center text-white transition-colors flex-shrink-0 shadow-lg shadow-emerald-900/20"
                  >
                    {isSending ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                  </button>
                </form>
              ) : (
                <div className="flex items-center gap-3 p-3 bg-slate-950 rounded-xl border border-dashed border-slate-800">
                  <div className="bg-amber-500/10 p-2 rounded-full"><Shield size={16} className="text-amber-500" /></div>
                  <div className="flex-1 text-xs text-slate-400">Sohbet <span className="text-amber-500 font-bold">Premium</span> üyeler içindir.</div>
                  <button className="text-xs font-bold bg-amber-600 text-white px-3 py-1.5 rounded-md">Üye Ol</button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB: STATS */}
        {activeTab === 'STATS' && (
          <div className="p-4 space-y-6">
            {/* Possession */}
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
              <h3 className="text-center text-xs font-bold text-slate-500 mb-3 uppercase tracking-widest">Topla Oynama</h3>
              <div className="flex items-end justify-between mb-2 px-1">
                <span className="text-2xl font-mono font-bold text-emerald-400">55%</span>
                <span className="text-2xl font-mono font-bold text-blue-400">45%</span>
              </div>
              <div className="flex h-2 rounded-full overflow-hidden bg-slate-800">
                <div className="w-[55%] bg-emerald-500"></div>
                <div className="w-[45%] bg-blue-500"></div>
              </div>
            </div>

            {/* Other Stats */}
            <div className="space-y-4">
              {[
                { label: 'Şut', home: 12, away: 8 },
                { label: 'İsabetli Şut', home: 5, away: 3 },
                { label: 'Faul', home: 14, away: 11 },
                { label: 'Korner', home: 6, away: 2 },
              ].map((stat, idx) => (
                 <div key={idx} className="flex items-center justify-between text-sm">
                    <span className="font-mono font-bold text-slate-300 w-8 text-center">{stat.home}</span>
                    <span className="text-xs text-slate-500 uppercase font-medium flex-1 text-center">{stat.label}</span>
                    <span className="font-mono font-bold text-slate-300 w-8 text-center">{stat.away}</span>
                 </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: LINEUPS */}
        {activeTab === 'LINEUPS' && (
          <div className="p-4 grid grid-cols-2 gap-4">
             <div className="bg-slate-900 rounded-xl p-3 border border-slate-800">
                <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-2">
                   <div className="w-1 h-4 bg-emerald-500 rounded-full"></div>
                   <span className="font-bold text-sm text-slate-200">{match.homeTeam.name}</span>
                </div>
                <ul className="space-y-2">
                   {['Gökhan (GK)', 'Mehmet', 'Yusuf', 'Ali', 'Burak', 'Candeias', 'Amaral', 'Tanque'].map((p, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-slate-400">
                         <User size={12} className="text-emerald-500/50" />
                         {p}
                      </li>
                   ))}
                </ul>
             </div>
             <div className="bg-slate-900 rounded-xl p-3 border border-slate-800">
                <div className="flex items-center gap-2 mb-4 border-b border-slate-800 pb-2">
                   <div className="w-1 h-4 bg-blue-500 rounded-full"></div>
                   <span className="font-bold text-sm text-slate-200">{match.awayTeam.name}</span>
                </div>
                <ul className="space-y-2">
                   {['Cihan (GK)', 'Bülent', 'Rotman', 'Donkor', 'Oğuz', 'Roshi', 'Burak', 'Kasongo'].map((p, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-slate-400">
                         <User size={12} className="text-blue-500/50" />
                         {p}
                      </li>
                   ))}
                </ul>
             </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default MatchTunnelView;