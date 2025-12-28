
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const menuGroups = [
    {
      title: "Command Center",
      items: [
        { id: 'dashboard', label: 'Career Command', icon: '📊' },
      ]
    },
    {
      title: "Employability Stack",
      items: [
        { id: 'resume', label: 'Resume Studio', icon: '🧠' },
        { id: 'placement', label: 'Placement Engine', icon: '🚀' },
        { id: 'interviews', label: 'Interview Arena', icon: '🎯' },
      ]
    },
    {
      title: "Market Intelligence",
      items: [
        { id: 'jobs', label: 'Opportunity Hub', icon: '💼' },
        { id: 'profile', label: 'My Profile', icon: '👤' },
        { id: 'assistant', label: 'AI Strategy Coach', icon: '✨' },
      ]
    }
  ];

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 bg-[#0F172A] text-slate-400 flex flex-col shrink-0 border-r border-slate-800">
        <div className="p-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black shadow-xl ring-4 ring-blue-500/10">P</div>
            <div>
              <h1 className="text-lg font-black text-white tracking-tight">PlacementOS</h1>
              <p className="text-[9px] font-bold text-blue-400 uppercase tracking-widest">Industry Validated</p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-8 overflow-y-auto py-4 custom-scrollbar">
          {menuGroups.map((group, idx) => (
            <div key={idx}>
              <p className="px-4 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">{group.title}</p>
              <div className="space-y-1.5">
                {group.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-[13px] font-bold transition-all group ${
                      activeTab === item.id 
                        ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20' 
                        : 'hover:bg-slate-800/50 hover:text-white'
                    }`}
                  >
                    <span className={`text-lg transition-transform group-hover:scale-110 ${activeTab === item.id ? 'scale-110' : ''}`}>{item.icon}</span>
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-800">
          <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 rounded-3xl p-5 border border-slate-700/50">
            <div className="flex justify-between items-center mb-4">
               <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Global Sync</span>
               <div className="flex gap-1">
                 <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></div>
               </div>
            </div>
            <p className="text-[11px] text-slate-300 font-medium leading-relaxed">System connected to LinkedIn, GitHub, and LeetCode APIs.</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto flex flex-col bg-[#F8FAFC]">
        <header className="h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200 flex items-center justify-between px-10 sticky top-0 z-40">
          <div className="flex items-center gap-6">
            <h2 className="text-sm font-black text-slate-900 uppercase tracking-[0.15em]">{activeTab === 'jobs' ? 'OPPORTUNITY HUB' : activeTab.replace('-', ' ')}</h2>
            <div className="h-6 w-px bg-slate-200"></div>
            <div className="hidden md:flex items-center gap-3 text-[10px] font-bold text-slate-400">
              <span>Home</span>
              <span>/</span>
              <span className="text-blue-600">{activeTab === 'jobs' ? 'Opportunity Hub' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100">
              <span className="text-xs font-bold text-slate-500 tracking-tight">Readiness: <span className="text-emerald-600 font-black">94%</span></span>
              <div className="w-24 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full w-[94%]"></div>
              </div>
            </div>
            <div className="flex items-center gap-4 border-l border-slate-100 pl-6 cursor-pointer" onClick={() => setActiveTab('profile')}>
              <button className="text-xl">🔔</button>
              <div className="w-10 h-10 rounded-2xl bg-slate-900 flex items-center justify-center text-white text-xs font-black shadow-lg">JS</div>
            </div>
          </div>
        </header>

        <div className="p-10 max-w-[1600px] mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
