
import React, { useState } from 'react';

const InterviewArena: React.FC = () => {
  const [activeMode, setActiveMode] = useState<'ai' | 'live'>('ai');

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <div className="flex flex-col lg:flex-row justify-between items-end gap-10">
        <div className="space-y-4">
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Interview Arena <span className="text-indigo-600">X</span></h2>
          <p className="text-slate-500 text-lg font-medium max-w-2xl">
            Bridge the gap between knowledge and performance. Practice with our AI or schedule real 1:1 sessions with industry mentors.
          </p>
        </div>
        <div className="flex bg-white p-1.5 rounded-[2.5rem] border border-slate-200 shadow-xl relative overflow-hidden">
          <div className={`absolute top-1.5 bottom-1.5 transition-all duration-500 bg-indigo-600 rounded-[2.2rem] shadow-lg shadow-indigo-500/20`} 
               style={{ left: activeMode === 'ai' ? '6px' : '50%', width: 'calc(50% - 9px)' }} 
          />
          <button onClick={() => setActiveMode('ai')} className={`relative z-10 px-10 py-5 rounded-[2rem] text-[11px] font-black uppercase tracking-[0.15em] transition-all duration-500 ${activeMode === 'ai' ? 'text-white' : 'text-slate-500'}`}>🤖 AI Simulation</button>
          <button onClick={() => setActiveMode('live')} className={`relative z-10 px-10 py-5 rounded-[2rem] text-[11px] font-black uppercase tracking-[0.15em] transition-all duration-500 ${activeMode === 'live' ? 'text-white' : 'text-slate-500'}`}>👨‍💼 Live Mentor</button>
        </div>
      </div>

      <div className="min-h-[600px]">
        {activeMode === 'ai' ? <AIInterviewHub /> : <LiveMentorHub />}
      </div>
    </div>
  );
};

const AIInterviewHub = () => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
    <div className="lg:col-span-2 bg-[#0F172A] rounded-[3rem] p-16 text-white text-center flex flex-col items-center justify-center space-y-10 shadow-2xl relative overflow-hidden">
       <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600 rounded-full blur-[120px] opacity-20 -mr-48 -mt-48"></div>
       <div className="w-32 h-32 bg-indigo-500/20 rounded-full flex items-center justify-center text-5xl animate-pulse">🎙️</div>
       <div className="space-y-4 relative z-10">
          <h3 className="text-3xl font-black">AI Voice Simulation Hub</h3>
          <p className="text-slate-400 max-w-lg mx-auto font-medium">Real-time feedback on confidence, clarity, and technical depth. Powered by Gemini 3 native audio.</p>
       </div>
       <div className="flex gap-4 relative z-10">
          <button className="bg-indigo-600 px-12 py-5 rounded-full font-black text-sm uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/30">Start Simulation</button>
          <button className="bg-slate-800 px-12 py-5 rounded-full font-black text-sm uppercase tracking-widest hover:bg-slate-700 transition-all border border-slate-700">Configure Role</button>
       </div>
    </div>

    <div className="space-y-8">
       <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm space-y-6">
          <h3 className="text-lg font-black text-slate-900 tracking-widest uppercase">Self-Guided Mocks</h3>
          <p className="text-xs text-slate-500 font-medium leading-relaxed">External platforms for structured peer-to-peer and AI sessions.</p>
          <div className="space-y-4">
            <a href="https://interviewing.io" target="_blank" rel="noreferrer" className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-500 transition-all group">
              <span className="font-bold text-slate-800">Interviewing.io</span>
              <span className="text-slate-300 group-hover:text-indigo-600">↗</span>
            </a>
            <a href="https://pramp.com" target="_blank" rel="noreferrer" className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-indigo-500 transition-all group">
              <span className="font-bold text-slate-800">Pramp (Peer Mocks)</span>
              <span className="text-slate-300 group-hover:text-indigo-600">↗</span>
            </a>
          </div>
       </div>
    </div>
  </div>
);

const LiveMentorHub = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {[
      { 
        name: 'Topmate', 
        icon: '💼', 
        desc: 'Direct 1:1 sessions with mentors from Google, Meta, and Amazon.', 
        link: 'https://topmate.io', 
        action: 'Schedule Interview' 
      },
      { 
        name: 'MentorCruise', 
        icon: '⚓', 
        desc: 'Long-term career coaching and placement preparation.', 
        link: 'https://mentorcruise.com', 
        action: 'Find a Mentor' 
      },
      { 
        name: 'Clarity.fm', 
        icon: '📞', 
        desc: 'Expert startup and leadership advice on-demand.', 
        link: 'https://clarity.fm', 
        action: 'Expert Call' 
      }
    ].map((m, i) => (
      <div key={i} className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm hover:shadow-2xl transition-all group flex flex-col justify-between">
         <div>
           <div className="text-4xl mb-6">{m.icon}</div>
           <h4 className="text-2xl font-black text-slate-900 mb-2">{m.name}</h4>
           <p className="text-xs text-slate-500 font-medium leading-relaxed mb-10">{m.desc}</p>
         </div>
         <a 
           href={m.link} 
           target="_blank" 
           rel="noreferrer" 
           className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest text-center group-hover:bg-indigo-600 transition-colors"
         >
           {m.action}
         </a>
      </div>
    ))}
  </div>
);

export default InterviewArena;
