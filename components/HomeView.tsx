import React from 'react';
import { Activity, Clock, MessageSquare, ArrowUp, ArrowRight, Radio } from 'lucide-react';
import { MOCK_NEWS, MOCK_MATCHES, MOCK_FORUM_POSTS } from '../constants';
import { ViewState, Match } from '../types';

interface HomeViewProps {
  onNavigate: (view: ViewState) => void;
  onOpenTunnel: (match: Match) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onOpenTunnel }) => {
  // Get popular posts (sorted by upvotes)
  const popularPosts = [...MOCK_FORUM_POSTS]
    .sort((a, b) => b.upvotes - a.upvotes)
    .slice(0, 3);

  // Get recent posts (using mock data as is for "recent" simulation)
  const recentPosts = [...MOCK_FORUM_POSTS]
    .slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Live / Upcoming Ticker */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            Canlı Skorlar
          </h2>
          <button onClick={() => onNavigate(ViewState.LEAGUES)} className="text-xs text-emerald-500 font-medium">Tümünü Gör</button>
        </div>
        
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {MOCK_MATCHES.map(match => (
            <div key={match.id} className="min-w-[280px] bg-slate-800 rounded-xl p-4 border border-slate-700 shadow-lg relative overflow-hidden group flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center text-xs text-slate-400 mb-2">
                  <span className="bg-slate-900 px-2 py-0.5 rounded text-slate-300">{match.league}</span>
                  {match.status === 'LIVE' ? (
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      {match.minute}' <Activity size={12} />
                    </span>
                  ) : (
                    <span>{new Date(match.date).toLocaleTimeString('tr-TR', {hour: '2-digit', minute:'2-digit'})}</span>
                  )}
                </div>
                
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-2">
                    <img src={match.homeTeam.logo} alt={match.homeTeam.name} className="w-8 h-8 rounded-full bg-slate-700 p-0.5" />
                    <span className="font-semibold">{match.homeTeam.name}</span>
                  </div>
                  <span className="text-xl font-bold font-mono">{match.status !== 'SCHEDULED' ? match.homeScore : '-'}</span>
                </div>
                
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <img src={match.awayTeam.logo} alt={match.awayTeam.name} className="w-8 h-8 rounded-full bg-slate-700 p-0.5" />
                    <span className="font-semibold">{match.awayTeam.name}</span>
                  </div>
                  <span className="text-xl font-bold font-mono">{match.status !== 'SCHEDULED' ? match.awayScore : '-'}</span>
                </div>
              </div>

              {/* Match Tunnel Button */}
              <button 
                onClick={() => onOpenTunnel(match)}
                className={`w-full py-2.5 rounded-lg text-xs font-bold text-white flex items-center justify-center gap-2 transition-all shadow-lg ${
                    match.status === 'LIVE' 
                    ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 shadow-emerald-900/30' 
                    : 'bg-slate-700 hover:bg-slate-600 border border-slate-600'
                }`}
              >
                <Radio size={14} className={match.status === 'LIVE' ? 'animate-pulse' : ''} />
                {match.status === 'LIVE' ? 'Tünele Gir' : 'Maç Merkezi'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Forum Integration Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <MessageSquare className="text-emerald-500" size={20} />
            Forum Gündemi
          </h2>
          <button 
            onClick={() => onNavigate(ViewState.FORUM)} 
            className="flex items-center gap-1 text-xs text-emerald-500 font-medium hover:text-emerald-400 transition-colors"
          >
            Foruma Git <ArrowRight size={12} />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {/* Popular Threads */}
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Activity size={12} className="text-orange-400" />
              Popüler Konular
            </h3>
            <div className="space-y-3">
              {popularPosts.map(post => (
                <div 
                  key={`pop-${post.id}`} 
                  onClick={() => onNavigate(ViewState.FORUM)}
                  className="flex items-start gap-3 p-2 hover:bg-slate-700/50 rounded-lg transition-colors cursor-pointer group"
                >
                  <div className="flex flex-col items-center gap-1 min-w-[32px] pt-0.5">
                    <ArrowUp size={16} className="text-slate-500 group-hover:text-emerald-500 transition-colors" />
                    <span className="text-xs font-bold text-slate-400">{post.upvotes}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-slate-200 truncate group-hover:text-white transition-colors">
                      {post.title}
                    </h4>
                    <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-1">
                      <span className="text-emerald-500/80">{post.author}</span>
                      <span>•</span>
                      <span>{post.comments} Yorum</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Latest Threads */}
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Clock size={12} className="text-blue-400" />
              Son Tartışmalar
            </h3>
            <div className="space-y-3">
              {recentPosts.map(post => (
                 <div 
                  key={`rec-${post.id}`} 
                  onClick={() => onNavigate(ViewState.FORUM)}
                  className="flex items-start gap-3 p-2 hover:bg-slate-700/50 rounded-lg transition-colors cursor-pointer group"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {post.flair && (
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-700 text-slate-300 font-bold">
                          {post.flair}
                        </span>
                      )}
                       <span className="text-[10px] text-slate-500">{post.timestamp}</span>
                    </div>
                    <h4 className="text-sm font-medium text-slate-200 line-clamp-1 group-hover:text-white transition-colors">
                      {post.title}
                    </h4>
                     <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-1">
                      <span className="text-slate-400">{post.author}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-slate-500 bg-slate-900/50 px-2 py-1 rounded text-xs">
                     <MessageSquare size={12} />
                     {post.comments}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Breaking News */}
      <section>
         <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
            <span className="bg-red-600 text-white text-[10px] px-1.5 py-0.5 rounded font-black uppercase tracking-wider">Son Dakika</span>
            Gündem
         </h2>
         <div className="grid gap-4 md:grid-cols-2">
            {MOCK_NEWS.map(news => (
              <article key={news.id} className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 shadow-sm hover:border-slate-600 transition-all cursor-pointer group">
                <div className="relative h-48">
                  <img src={news.imageUrl} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80"></div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-xs font-medium text-emerald-400 mb-1 block">{news.source}</span>
                    <h3 className="font-bold text-white text-lg leading-tight">{news.title}</h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-slate-400 line-clamp-2">{news.summary}</p>
                  <div className="flex items-center gap-1 mt-3 text-xs text-slate-500">
                    <Clock size={12} />
                    <span>{news.date}</span>
                  </div>
                </div>
              </article>
            ))}
         </div>
      </section>
    </div>
  );
};

export default HomeView;