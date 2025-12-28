
import React, { useState } from 'react';

const OpportunityHub: React.FC = () => {
  const [activeView, setActiveView] = useState<'jobs' | 'assessments'>('jobs');
  const [filter, setFilter] = useState('');

  const realJobs = [
    { 
      id: '1', 
      title: 'Frontend Developer', 
      company: 'TCS', 
      location: 'Visakhapatnam', 
      salary: '₹3.5–6 LPA',
      matchScore: 85,
      status: '🟢 Ready',
      link: 'https://www.linkedin.com/jobs/',
      source: 'LinkedIn'
    },
    { 
      id: '2', 
      title: 'Full Stack Engineer', 
      company: 'Microsoft', 
      location: 'Hyderabad', 
      salary: '₹12–24 LPA',
      matchScore: 62,
      status: '🔴 Needs Improvement',
      link: 'https://careers.microsoft.com/',
      source: 'Company Portal'
    },
    { 
      id: '3', 
      title: 'Product Engineer', 
      company: 'Zomato', 
      location: 'Remote', 
      salary: '₹18–35 LPA',
      matchScore: 74,
      status: '🟡 Almost Ready',
      link: 'https://wellfound.com/jobs',
      source: 'Wellfound'
    }
  ];

  const assessmentCategories = [
    { 
      title: 'Core Languages', 
      items: ['C', 'C++', 'Java', 'Python', 'JavaScript', 'TypeScript'],
      platform: 'HackerRank',
      link: 'https://www.hackerrank.com/domains/tutorials/10-days-of-javascript'
    },
    { 
      title: 'Web & Frameworks', 
      items: ['React', 'Node.js', 'Express', 'Django', 'Spring Boot'],
      platform: 'CodeSignal',
      link: 'https://codesignal.com/'
    },
    { 
      title: 'Data & ML', 
      items: ['SQL', 'MongoDB', 'Data Science', 'Machine Learning'],
      platform: 'LeetCode SQL',
      link: 'https://leetcode.com/studyplan/top-sql-50/'
    },
    { 
      title: 'Cloud & DevOps', 
      items: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'CI/CD'],
      platform: 'AWS Skill Builder',
      link: 'https://explore.skillbuilder.aws/'
    },
    { 
      title: 'CS Fundamentals', 
      items: ['DSA', 'Operating Systems', 'DBMS', 'System Design'],
      platform: 'LeetCode',
      link: 'https://leetcode.com/problemset/all/'
    }
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
             <span className="bg-blue-600 text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest">Premium Discovery</span>
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Opportunity Hub</h2>
          <p className="text-slate-500 text-lg font-medium">AI-matched jobs + real assessments + readiness insights</p>
        </div>
        
        <div className="flex bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
           <button 
             onClick={() => setActiveView('jobs')}
             className={`px-8 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all ${activeView === 'jobs' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
           >
             Hiring Gateway
           </button>
           <button 
             onClick={() => setActiveView('assessments')}
             className={`px-8 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all ${activeView === 'assessments' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
           >
             Assessment Center
           </button>
        </div>
      </div>

      {activeView === 'jobs' ? (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 flex items-center gap-4 shadow-sm">
            <div className="p-3 bg-slate-100 rounded-2xl">🔍</div>
            <input 
              type="text" 
              placeholder="Filter by role, skills, or company..." 
              className="flex-1 bg-transparent outline-none font-medium text-slate-600"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-6">
            {realJobs.map((job) => (
              <div key={job.id} className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm hover:shadow-2xl hover:border-blue-500 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-10 group">
                <div className="flex gap-8">
                  <div className="w-20 h-20 bg-slate-50 rounded-[2rem] border border-slate-100 flex items-center justify-center text-3xl group-hover:scale-105 transition-transform">🏢</div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-4">
                      <h4 className="text-2xl font-black text-slate-900 leading-tight">{job.title}</h4>
                      <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                        job.matchScore > 80 ? 'bg-emerald-50 text-emerald-600' : job.matchScore > 60 ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'
                      }`}>
                        🧠 {job.matchScore}% Match
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-6 text-sm font-bold text-slate-500">
                       <span>{job.company}</span>
                       <span>📍 {job.location}</span>
                       <span className="text-emerald-600">{job.salary}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-3 min-w-[240px]">
                  <div className="w-full bg-slate-50 p-4 rounded-2xl border border-slate-100 text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1">AI Readiness</p>
                    <p className="text-sm font-black text-slate-800">{job.status}</p>
                  </div>
                  <div className="flex gap-2 w-full">
                    <button 
                      onClick={() => window.open(job.link, '_blank')}
                      className="flex-1 bg-slate-900 text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition-all"
                    >
                      View on {job.source}
                    </button>
                    <button 
                      onClick={() => setActiveView('assessments')}
                      className="px-6 bg-blue-50 text-blue-600 rounded-2xl hover:bg-blue-100 transition-all"
                    >
                      🧪
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {assessmentCategories.map((cat, i) => (
            <div key={i} className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm flex flex-col justify-between group hover:border-blue-500 transition-all">
              <div className="space-y-6">
                <h3 className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">{cat.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map(item => (
                    <span key={item} className="px-3 py-1 bg-slate-50 text-slate-500 rounded-lg text-[10px] font-black uppercase tracking-tight">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-10 pt-8 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Partner Platform</p>
                  <p className="text-xs font-bold text-slate-700">{cat.platform}</p>
                </div>
                <button 
                  onClick={() => window.open(cat.link, '_blank')}
                  className="bg-blue-600 text-white px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all"
                >
                  Start Assessment
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <footer className="pt-12 border-t border-slate-200">
        <p className="text-[10px] text-center text-slate-400 font-medium uppercase tracking-[0.2em] leading-relaxed max-w-4xl mx-auto">
          Job opportunities and assessments redirect to third-party platforms. All trademarks belong to their respective owners. Our platform provides AI-based readiness insights and preparation guidance.
        </p>
      </footer>
    </div>
  );
};

export default OpportunityHub;
