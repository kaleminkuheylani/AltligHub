import React, { useState } from 'react';
import { MessageSquare, ArrowBigUp, ArrowBigDown, Share2, AlertOctagon, Bot, Shield, Plus, X, Loader2, AlertTriangle } from 'lucide-react';
import { MOCK_FORUM_POSTS } from '../constants';
import { ForumPost } from '../types';
import { moderateContent } from '../services/botService';

interface ForumViewProps {
  isPremium: boolean;
}

const ForumView: React.FC<ForumViewProps> = ({ isPremium }) => {
  const [posts, setPosts] = useState<ForumPost[]>(MOCK_FORUM_POSTS);
  
  // Creation Form States
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [moderationError, setModerationError] = useState<string | null>(null);

  const handleVote = (id: number, type: 'up' | 'down') => {
    setPosts(posts.map(post => {
      if (post.id === id) {
        return {
          ...post,
          upvotes: type === 'up' ? post.upvotes + 1 : post.upvotes - 1
        };
      }
      return post;
    }));
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setModerationError(null);

    // AI Bot Moderation
    const moderation = await moderateContent(`${newTitle} ${newContent}`, 'FORUM');

    if (!moderation.allowed) {
      setModerationError(moderation.reason || "İçeriğiniz topluluk kurallarına uymuyor.");
      setIsSubmitting(false);
      return;
    }

    // Success - Create Post
    const newPost: ForumPost = {
      id: Date.now(),
      author: 'Siz',
      title: newTitle,
      content: newContent,
      type: 'TEXT',
      upvotes: 0,
      comments: 0,
      timestamp: 'Şimdi',
    };

    setPosts([newPost, ...posts]);
    setNewTitle('');
    setNewContent('');
    setIsCreating(false);
    setIsSubmitting(false);
  };

  return (
    <div className="space-y-4">
      {/* Create Post Section */}
      {!isCreating ? (
        <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex gap-3 items-center">
          <div className="w-10 h-10 rounded-full bg-slate-600 flex-shrink-0" />
          <div 
            onClick={() => isPremium && setIsCreating(true)}
            className={`flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-slate-400 transition-colors ${isPremium ? 'cursor-pointer hover:border-slate-500' : 'cursor-not-allowed opacity-70'}`}
          >
            {isPremium ? "Bir tartışma başlat..." : "Sadece Premium üyeler konu açabilir."}
          </div>
          <button 
            disabled={!isPremium}
            onClick={() => setIsCreating(true)}
            className={`p-2 rounded-lg text-white transition-colors ${isPremium ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-slate-700 cursor-not-allowed opacity-50'}`}
          >
            <Plus size={20} />
          </button>
        </div>
      ) : (
        <form onSubmit={handleCreatePost} className="bg-slate-800 p-4 rounded-xl border border-slate-700 space-y-4 animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-white">Yeni Konu Oluştur</h3>
            <button 
              type="button" 
              onClick={() => { setIsCreating(false); setModerationError(null); }} 
              className="text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          <div className="space-y-3">
             <input 
              type="text" 
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Başlık"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500"
              maxLength={100}
            />
            <textarea 
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="Düşüncelerinizi paylaşın..."
              rows={3}
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500 resize-none"
            />
          </div>

          {moderationError && (
             <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg flex items-start gap-2 text-red-200 text-sm">
                <AlertTriangle size={16} className="mt-0.5 text-red-500 flex-shrink-0" />
                <span>{moderationError}</span>
             </div>
          )}

          <div className="flex justify-end gap-2">
            <button 
              type="button"
              onClick={() => setIsCreating(false)}
              className="px-4 py-2 text-slate-400 hover:text-white text-sm font-medium"
            >
              İptal
            </button>
            <button 
              type="submit"
              disabled={isSubmitting || !newTitle.trim() || !newContent.trim()}
              className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-lg text-sm font-bold flex items-center gap-2"
            >
              {isSubmitting && <Loader2 size={14} className="animate-spin" />}
              {isSubmitting ? 'Kontrol Ediliyor...' : 'Paylaş'}
            </button>
          </div>
          
          <div className="text-[10px] text-slate-500 text-center pt-2 border-t border-slate-700/50">
            <Shield size={10} className="inline mr-1" />
            İçerikler yapay zeka moderasyonu ile kontrol edilmektedir.
          </div>
        </form>
      )}

      {/* Info Banner */}
      <div className="bg-blue-900/20 border border-blue-500/30 p-3 rounded-lg flex items-start gap-3 text-sm text-blue-200">
        <Shield size={18} className="mt-0.5 text-blue-400 flex-shrink-0" />
        <p>
          Bu forum moderasyon botları tarafından denetlenmektedir. Bot hesapları <span className="inline-flex items-center gap-0.5 bg-slate-700 px-1 rounded text-[10px] text-slate-300"><Bot size={10} /> BOT</span> etiketi taşır.
        </p>
      </div>

      {/* Posts Feed */}
      <div className="space-y-3">
        {posts.map(post => (
          <div key={post.id} className={`bg-slate-800 rounded-xl border ${post.type === 'MATCH_THREAD' ? 'border-emerald-500/30' : 'border-slate-700'} overflow-hidden`}>
            <div className="flex">
              {/* Vote Sidebar */}
              <div className="w-12 bg-slate-800/50 flex flex-col items-center p-3 gap-1 border-r border-slate-700/50">
                <button onClick={() => handleVote(post.id, 'up')} className="text-slate-400 hover:text-emerald-400 hover:bg-slate-700 p-1 rounded">
                  <ArrowBigUp size={24} />
                </button>
                <span className="font-bold text-sm text-slate-200">{post.upvotes}</span>
                <button onClick={() => handleVote(post.id, 'down')} className="text-slate-400 hover:text-red-400 hover:bg-slate-700 p-1 rounded">
                  <ArrowBigDown size={24} />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 p-3">
                {/* Meta Header */}
                <div className="flex items-center gap-2 mb-2 text-xs">
                  {post.isBot ? (
                    <span className="flex items-center gap-1 bg-purple-500/20 text-purple-300 px-1.5 py-0.5 rounded border border-purple-500/30 font-medium">
                      <Bot size={12} />
                      {post.botType}
                    </span>
                  ) : (
                     <span className="font-bold text-slate-300">{post.author}</span>
                  )}
                  <span className="text-slate-500">• {post.timestamp}</span>
                  {post.flair && (
                    <span className={`px-2 py-0.5 rounded-full font-bold ${post.flair === 'DERBİ' ? 'bg-red-500/20 text-red-400' : 'bg-slate-700 text-slate-300'}`}>
                      {post.flair}
                    </span>
                  )}
                </div>

                {/* Title & Body */}
                <h3 className="font-bold text-lg text-slate-100 mb-1">{post.title}</h3>
                <p className="text-slate-400 text-sm mb-3">{post.content}</p>

                {/* Footer Actions */}
                <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
                  <button className="flex items-center gap-1.5 hover:bg-slate-700 px-2 py-1 rounded transition-colors">
                    <MessageSquare size={16} />
                    {post.comments} Yorum
                  </button>
                  <button className="flex items-center gap-1.5 hover:bg-slate-700 px-2 py-1 rounded transition-colors">
                    <Share2 size={16} />
                    Paylaş
                  </button>
                  <button className="flex items-center gap-1.5 hover:bg-slate-700 px-2 py-1 rounded transition-colors ml-auto">
                    <AlertOctagon size={16} />
                    Bildir
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForumView;