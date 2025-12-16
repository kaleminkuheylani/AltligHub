import React from 'react';
import { Home, Trophy, MessageSquare, Crown, Menu } from 'lucide-react';
import { ViewState } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: ViewState;
  onNavigate: (view: ViewState) => void;
  isPremium: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, onNavigate, isPremium }) => {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col pb-20 md:pb-0">
      {/* Top Navbar (Desktop + Mobile Header) */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate(ViewState.HOME)}>
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center transform -skew-x-12">
              <span className="text-slate-900 font-bold text-lg skew-x-12">A</span>
            </div>
            <h1 className="font-bold text-xl tracking-tight">AltLig<span className="text-emerald-500">Hub</span></h1>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <NavButton 
              active={activeView === ViewState.HOME} 
              onClick={() => onNavigate(ViewState.HOME)} 
              icon={<Home size={18} />} 
              label="Haberler" 
            />
            <NavButton 
              active={activeView === ViewState.LEAGUES} 
              onClick={() => onNavigate(ViewState.LEAGUES)} 
              icon={<Trophy size={18} />} 
              label="Ligler" 
            />
            <NavButton 
              active={activeView === ViewState.FORUM} 
              onClick={() => onNavigate(ViewState.FORUM)} 
              icon={<MessageSquare size={18} />} 
              label="Forum" 
            />
            <button 
              onClick={() => onNavigate(ViewState.PREMIUM)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition-all ${isPremium ? 'bg-amber-500/10 text-amber-500 border border-amber-500/50' : 'bg-emerald-600 hover:bg-emerald-500 text-white'}`}
            >
              <Crown size={16} />
              {isPremium ? 'Premium Üye' : 'Premium Ol'}
            </button>
          </nav>

           <div className="md:hidden">
             {/* Simple Premium Badge for Mobile Header */}
             {isPremium && <Crown size={20} className="text-amber-500" />}
           </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full p-4">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-950 border-t border-slate-800 z-50 pb-safe">
        <div className="flex justify-around items-center h-16">
          <MobileNavButton 
            active={activeView === ViewState.HOME} 
            onClick={() => onNavigate(ViewState.HOME)} 
            icon={<Home size={24} />} 
            label="Ana Sayfa" 
          />
          <MobileNavButton 
            active={activeView === ViewState.LEAGUES} 
            onClick={() => onNavigate(ViewState.LEAGUES)} 
            icon={<Trophy size={24} />} 
            label="Ligler" 
          />
          <MobileNavButton 
            active={activeView === ViewState.FORUM} 
            onClick={() => onNavigate(ViewState.FORUM)} 
            icon={<MessageSquare size={24} />} 
            label="Forum" 
          />
          <MobileNavButton 
            active={activeView === ViewState.PREMIUM} 
            onClick={() => onNavigate(ViewState.PREMIUM)} 
            icon={<Crown size={24} />} 
            label="Premium" 
            isSpecial={!isPremium}
          />
        </div>
      </nav>
    </div>
  );
};

const NavButton = ({ active, onClick, icon, label }: any) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${active ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-400 hover:text-slate-200'}`}
  >
    {icon}
    {label}
  </button>
);

const MobileNavButton = ({ active, onClick, icon, label, isSpecial }: any) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${active ? 'text-emerald-400' : isSpecial ? 'text-amber-500' : 'text-slate-500'}`}
  >
    {icon}
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);

export default Layout;