import React, { useState, useEffect, useRef } from 'react';
import { Send, ArrowLeft, Users, Shield, Bot, MoreVertical } from 'lucide-react';
import { Match, ViewState } from '../types';

interface MatchChatViewProps {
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
  teamColor?: string; // 'home' or 'away' to color code usernames
}

const MatchChatView: React.FC<MatchChatViewProps> = ({ match, onBack, isPremium }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, user: 'MatchBot', text: `Canlı Sohbet Odası: ${match.homeTeam.name} - ${match.awayTeam.name} maçına hoşgeldiniz! Kurallara uyunuz.`, time: 'Başlangıç', isBot: true },
    { id: 2, user: 'taraftar_41', text: 'Bugün kesin alacağız maçı!', time: '10:00', teamColor: 'home' },
    { id: 3, user: 'sakarya_fan', text: 'Zor maç olacak, başarılar.', time: '10:02', teamColor: 'away' },
  ]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Simulate incoming messages
  useEffect(() => {
    if (match.status !== 'FINISHED') {
      const timer = setInterval(() => {
        const randomMsgs = [
          "Hakem ne yapıyor ya?!",
          "Harika pas!",
          "Gol gelir birazdan...",
          "Defans çok açık veriyor.",
          "Hocanın değişiklik yapması lazım."
        ];
        const randomMsg = randomMsgs[Math.floor(Math.random() * randomMsgs.length)];
        const newMessage: ChatMessage = {
          id: Date.now(),
          user: `misafir_${Math.floor(Math.random() * 1000)}`,
          text: randomMsg,
          time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
          teamColor: Math.random() > 0.5 ? 'home' : 'away'
        };
        setMessages(prev => [...prev, newMessage]);
      }, 5000 + Math.random() * 5000); // Random interval 5-10s

      return () => clearInterval(timer);
    }
  }, [match.status]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now(),
      user: 'Ben',
      text: inputText,
      time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
      isSelf: true
    };

    setMessages(prev => [...prev, newMessage]);
    setInputText('');
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] md:h-[600px] bg-slate-900 md:bg-slate-800 md:border md:border-slate-700 md:rounded-xl overflow-hidden relative">
      {/* Chat Header */}
      <div className="bg-slate-950 p-4 border-b border-slate-800 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-100">{match.homeTeam.name} vs {match.awayTeam.name}</span>
              {match.status === 'LIVE' && (
                <span className="px-1.5 py-0.5 bg-red-500/20 text-red-500 text-[10px] font-bold rounded animate-pulse">CANLI</span>
              )}
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
               <span className="flex items-center gap-1"><Users size={12} /> 1,243 kişi</span>
               <span>•</span>
               <span className="font-mono">{match.status === 'LIVE' ? `${match.homeScore} - ${match.awayScore}` : match.status === 'FINISHED' ? 'MS' : 'Başlamadı'}</span>
            </div>
          </div>
        </div>
        <button className="text-slate-400 hover:text-white">
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900/50">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.isSelf ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] md:max-w-[70%] rounded-2xl px-4 py-2 ${
              msg.isSelf 
                ? 'bg-emerald-600 text-white rounded-br-none' 
                : msg.isBot
                  ? 'bg-slate-800 border border-purple-500/30 text-slate-300 w-full text-center text-xs py-1'
                  : 'bg-slate-800 text-slate-200 rounded-bl-none'
            }`}>
              {!msg.isSelf && !msg.isBot && (
                <div className={`text-xs font-bold mb-0.5 ${msg.teamColor === 'home' ? 'text-green-400' : 'text-blue-400'}`}>
                  {msg.user}
                </div>
              )}
              {msg.isBot && (
                <div className="flex items-center justify-center gap-1 text-purple-400 font-bold mb-0.5">
                  <Bot size={10} /> {msg.user}
                </div>
              )}
              <p className="text-sm leading-relaxed">{msg.text}</p>
              <span className={`text-[10px] block text-right mt-1 ${msg.isSelf ? 'text-emerald-200' : 'text-slate-500'}`}>
                {msg.time}
              </span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 bg-slate-950 border-t border-slate-800">
        {isPremium ? (
          <form onSubmit={handleSend} className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Mesaj yaz..."
              className="flex-1 bg-slate-800 border border-slate-700 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 transition-colors text-white"
            />
            <button 
              type="submit" 
              className="w-10 h-10 bg-emerald-600 hover:bg-emerald-500 rounded-full flex items-center justify-center text-white transition-colors flex-shrink-0"
              disabled={!inputText.trim()}
            >
              <Send size={18} />
            </button>
          </form>
        ) : (
          <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg border border-slate-800">
            <div className="bg-amber-500/20 p-2 rounded-full">
              <Shield size={16} className="text-amber-500" />
            </div>
            <div className="flex-1 text-xs text-slate-400">
              Sohbete katılmak için <span className="text-amber-500 font-bold">Premium</span> üye olmalısınız.
            </div>
            <button className="text-xs font-bold bg-amber-600 text-white px-3 py-1.5 rounded-md hover:bg-amber-500">
              Yükselt
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MatchChatView;