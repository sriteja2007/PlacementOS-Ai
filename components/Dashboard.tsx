
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, AreaChart, Area } from 'recharts';

const funnelData = [
  { name: 'Applied', value: 24, color: '#3B82F6' },
  { name: 'Screening', value: 12, color: '#F59E0B' },
  { name: 'Technical', value: 6, color: '#10B981' },
  { name: 'Final Round', value: 3, color: '#8B5CF6' },
  { name: 'Offer', value: 1, color: '#EC4899' },
];

const activityData = [
  { day: 'Mon', apps: 4 },
  { day: 'Tue', apps: 7 },
  { day: 'Wed', apps: 5 },
  { day: 'Thu', apps: 9 },
  { day: 'Fri', apps: 12 },
  { day: 'Sat', apps: 4 },
  { day: 'Sun', apps: 6 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Active Applications', value: '24', icon: '📂', trend: '+12%', color: 'blue' },
          { label: 'Interviews Scheduled', value: '03', icon: '🎙️', trend: 'Next: 2pm', color: 'indigo' },
          { label: 'Shortlist Rate', value: '64%', icon: '⭐', trend: 'Top 10%', color: 'emerald' },
          { label: 'Saved Jobs', value: '18', icon: '🔖', trend: '5 expiring', color: 'amber' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-2xl bg-${stat.color}-50 flex items-center justify-center text-2xl`}>
                {stat.icon}
              </div>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg uppercase tracking-wider">
                {stat.trend}
              </span>
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
            <p className="text-3xl font-black text-slate-900 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Application Performance</h3>
                <p className="text-sm text-slate-500">Track your progress across the placement funnel</p>
              </div>
              <select className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-xs font-bold outline-none">
                <option>Last 30 Days</option>
                <option>Last 6 Months</option>
              </select>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={funnelData} barGap={12}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 11, fontWeight: 600}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 11, fontWeight: 600}} />
                  <Tooltip 
                    cursor={{fill: '#F8FAFC'}}
                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'}} 
                  />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={40}>
                    {funnelData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Upcoming Events</h3>
            <div className="space-y-4">
              {[
                { title: 'Google Technical Interview', company: 'Google', time: 'Tomorrow, 10:00 AM', icon: '🔵' },
                { title: 'Career Fair: FinTech 2024', company: 'Placement Cell', time: 'Feb 28, 02:00 PM', icon: '🏛️' },
                { title: 'Resume Review Workshop', company: 'PlacementOS AI', time: 'Mar 01, 04:30 PM', icon: '✨' }
              ].map((event, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="text-2xl">{event.icon}</div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{event.title}</p>
                      <p className="text-xs text-slate-500">{event.company}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-blue-600">{event.time}</p>
                    <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 hover:text-blue-600">Join Link</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-8">
          {/* Profile Strength */}
          <div className="bg-[#0F172A] p-8 rounded-3xl shadow-xl text-white">
            <h3 className="text-lg font-bold mb-6">Profile Readiness</h3>
            <div className="flex items-center justify-center mb-6 relative">
              <svg className="w-40 h-40 transform -rotate-90">
                <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="10" fill="transparent" className="text-slate-800" />
                <circle 
                  cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="10" fill="transparent" 
                  className="text-blue-500" 
                  strokeDasharray={2 * Math.PI * 70} 
                  strokeDashoffset={2 * Math.PI * 70 * (1 - 0.85)} 
                  strokeLinecap="round" 
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-4xl font-black">85</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Excellent</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 text-center mb-6 px-4">Your profile is 15% away from being "Star Candidate" level.</p>
            <button className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl text-sm font-bold transition-all">
              Optimize Profile
            </button>
          </div>

          {/* Quick AI Action */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 rounded-3xl shadow-xl text-white">
            <div className="mb-4 text-3xl">✨</div>
            <h3 className="text-lg font-bold mb-2">AI Interview Coach</h3>
            <p className="text-xs text-indigo-100 mb-6 leading-relaxed">Prepare for your Google interview with real-time feedback using our AI voice engine.</p>
            <button className="w-full bg-white text-indigo-700 hover:bg-indigo-50 py-3 rounded-xl text-sm font-bold transition-all">
              Start Mock Interview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
