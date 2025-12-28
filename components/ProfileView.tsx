
import React from 'react';

const ProfileView: React.FC = () => {
  const profileData = {
    basic: {
      name: "Jayesh Sharma",
      avatar: "JS",
      branch: "Computer Science & Engineering",
      college: "GVP College of Engineering",
      year: "4th Year",
      location: "Visakhapatnam, AP"
    },
    readiness: {
      score: 78,
      status: "Almost Ready",
      strengths: ["React", "JavaScript", "UI Design"],
      improvements: ["Aptitude", "System Design"],
      nextStep: "Take Quantitative Aptitude Test"
    },
    resume: {
      score: 82,
      lastUpdated: "Oct 24, 2024",
      fileName: "Jayesh_Resume_SDE.pdf"
    },
    skills: [
      { name: "Java", level: "Intermediate", verified: true },
      { name: "Python", level: "Beginner", verified: false },
      { name: "React", level: "Advanced", verified: true },
      { name: "Node.js", level: "Intermediate", verified: true }
    ],
    learning: {
      paths: [
        { name: "Full Stack Web Development", progress: 45 },
        { name: "UI/UX Design", progress: 80 },
        { name: "Data Science", progress: 20 }
      ],
      skillTree: "Level 2 – In Progress"
    },
    assessments: [
      { name: "Aptitude", score: 78 },
      { name: "DSA", score: 65 },
      { name: "English", score: 85 }
    ],
    interviews: {
      ai: { attempts: 3, feedback: "Improve confidence and structural clarity in technical answers." },
      mentor: { upcoming: 1, lastFeedback: "Strong logical approach, needs better articulation." }
    },
    applications: {
      stats: { applied: 6, calls: 2, offers: 0 },
      recent: [
        { role: "Frontend Intern", company: "TCS", status: "Interviewing" },
        { role: "SDE-1", company: "Wipro", status: "Applied" }
      ]
    },
    achievements: [
      "First Resume Uploaded",
      "100 Coding Problems Solved",
      "30-Day Learning Streak"
    ]
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-20">
      {/* 1. Basic Details Header */}
      <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-10">
        <div className="w-32 h-32 rounded-[2.5rem] bg-blue-600 flex items-center justify-center text-4xl font-black text-white shadow-2xl ring-8 ring-blue-50">
          {profileData.basic.avatar}
        </div>
        <div className="flex-1 text-center md:text-left space-y-2">
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">{profileData.basic.name}</h2>
          <p className="text-lg font-bold text-slate-500">{profileData.basic.branch}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs font-black uppercase tracking-widest text-slate-400 pt-2">
            <span>🏛️ {profileData.basic.college}</span>
            <span>📅 {profileData.basic.year}</span>
            <span>📍 {profileData.basic.location}</span>
          </div>
        </div>
        <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl">
          Edit Profile
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 2. Job Readiness Status */}
        <div className="lg:col-span-2 bg-[#0F172A] p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-20 -mr-32 -mt-32"></div>
          <div>
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-black uppercase tracking-widest">🎯 Job Readiness</h3>
              <span className="bg-emerald-500 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Almost Ready</span>
            </div>
            <div className="flex items-center gap-10 mb-10">
              <div className="text-7xl font-black text-blue-500">{profileData.readiness.score}%</div>
              <div className="space-y-4 flex-1">
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Top Strengths</p>
                  <p className="text-sm font-bold text-slate-200">{profileData.readiness.strengths.join(', ')}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Areas to Improve</p>
                  <p className="text-sm font-bold text-slate-400">{profileData.readiness.improvements.join(', ')}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 p-6 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">Recommended Next Step</p>
              <p className="font-bold text-slate-100">👉 {profileData.readiness.nextStep}</p>
            </div>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-700 transition-all whitespace-nowrap">
              Action Now
            </button>
          </div>
        </div>

        {/* 3. My Resume */}
        <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">📄 My Resume</h3>
              <span className="text-[10px] font-black text-blue-600">ATS: {profileData.resume.score}</span>
            </div>
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex items-center gap-4">
              <div className="text-3xl">📄</div>
              <div className="overflow-hidden">
                <p className="font-bold text-slate-800 truncate text-sm">{profileData.resume.fileName}</p>
                <p className="text-[10px] text-slate-400 font-medium">Updated: {profileData.resume.lastUpdated}</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-8">
            <button className="bg-slate-100 text-slate-600 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all">Edit</button>
            <button className="bg-slate-100 text-slate-600 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-200 transition-all">Download</button>
            <button className="col-span-2 bg-slate-900 text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 transition-all mt-1">Analyze AI Score</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* 4. My Skills */}
        <div className="lg:col-span-1 bg-white p-8 rounded-[3rem] border border-slate-200 shadow-sm space-y-6">
          <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">🛠️ Verified Skills</h3>
          <div className="space-y-4">
            {profileData.skills.map((skill, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <div>
                  <p className="text-sm font-bold text-slate-800">{skill.name} {skill.verified && <span className="text-blue-500 ml-1">✔</span>}</p>
                  <p className="text-[10px] font-black text-slate-400 uppercase">{skill.level}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Learning Progress */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[3rem] border border-slate-200 shadow-sm flex flex-col">
          <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-6">📚 Learning Paths</h3>
          <div className="space-y-6 flex-1">
            {profileData.learning.paths.map((path, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between items-end">
                  <span className="text-sm font-bold text-slate-700">{path.name}</span>
                  <span className="text-[10px] font-black text-blue-600">{path.progress}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-600 h-full transition-all duration-1000" style={{ width: `${path.progress}%` }}></div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Skill Tree</p>
              <p className="text-xs font-bold text-slate-700">{profileData.learning.skillTree}</p>
            </div>
            <button className="bg-blue-50 text-blue-600 px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-100 transition-all">Continue Path</button>
          </div>
        </div>

        {/* 6. Tests & Scores */}
        <div className="lg:col-span-1 bg-white p-8 rounded-[3rem] border border-slate-200 shadow-sm space-y-6">
          <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">🧪 Recent Tests</h3>
          <div className="space-y-4">
            {profileData.assessments.map((test, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-blue-50/50 rounded-2xl border border-blue-100/50">
                <p className="text-sm font-bold text-slate-800">{test.name}</p>
                <p className="text-sm font-black text-blue-600">{test.score}%</p>
              </div>
            ))}
          </div>
          <button className="w-full bg-slate-900 text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest">New Test</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 7. Interviews */}
        <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm space-y-8">
          <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">🤖 Interview Status</h3>
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <p className="text-xs font-bold text-slate-800">AI Mock Attempts</p>
                <span className="text-lg font-black text-blue-600">{profileData.interviews.ai.attempts}</span>
              </div>
              <p className="text-[10px] text-slate-500 leading-relaxed italic bg-slate-50 p-4 rounded-2xl border border-slate-100">
                Feedback: {profileData.interviews.ai.feedback}
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <p className="text-xs font-bold text-slate-800">Mentor Sessions</p>
                <span className="text-lg font-black text-emerald-600">{profileData.interviews.mentor.upcoming} Upcoming</span>
              </div>
              <p className="text-[10px] text-slate-500 leading-relaxed italic bg-slate-50 p-4 rounded-2xl border border-slate-100">
                Prev: {profileData.interviews.mentor.lastFeedback}
              </p>
            </div>
          </div>
          <button className="w-full bg-blue-600 text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 shadow-lg shadow-blue-500/20">Schedule Expert Mock</button>
        </div>

        {/* 8. Job Applications */}
        <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm space-y-8 flex flex-col">
          <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">📊 Applications Tracker</h3>
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-slate-50 p-4 rounded-2xl text-center border border-slate-100">
              <p className="text-lg font-black text-slate-900">{profileData.applications.stats.applied}</p>
              <p className="text-[8px] font-black text-slate-400 uppercase">Applied</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-2xl text-center border border-blue-100">
              <p className="text-lg font-black text-blue-600">{profileData.applications.stats.calls}</p>
              <p className="text-[8px] font-black text-blue-500 uppercase">Calls</p>
            </div>
            <div className="bg-emerald-50 p-4 rounded-2xl text-center border border-emerald-100">
              <p className="text-lg font-black text-emerald-600">{profileData.applications.stats.offers}</p>
              <p className="text-[8px] font-black text-emerald-500 uppercase">Offers</p>
            </div>
          </div>
          <div className="space-y-4 flex-1">
            {profileData.applications.recent.map((app, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div>
                  <p className="text-xs font-bold text-slate-800">{app.role}</p>
                  <p className="text-[9px] font-black text-slate-400 uppercase">{app.company}</p>
                </div>
                <span className="text-[9px] font-black uppercase text-blue-600">{app.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 9 & 10. Achievements & Settings */}
        <div className="space-y-8">
          <div className="bg-emerald-600 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full blur-[60px] opacity-10 -mr-16 -mt-16"></div>
            <h3 className="text-xs font-black uppercase tracking-widest mb-6">🏅 Top Achievements</h3>
            <div className="space-y-3">
              {profileData.achievements.map((ach, i) => (
                <div key={i} className="flex items-center gap-3 text-xs font-bold">
                  <span className="bg-white/20 w-6 h-6 rounded-full flex items-center justify-center">✨</span>
                  {ach}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-[3rem] border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">⚙️ Preferences</h3>
            <div className="space-y-4">
              <div className="space-y-1">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Target Role</p>
                <p className="text-xs font-bold text-slate-800">Frontend / SDE-1</p>
              </div>
              <div className="space-y-1">
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Preferred MNCs</p>
                <p className="text-xs font-bold text-slate-800">Microsoft, Google, TCS</p>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs font-bold text-slate-700">Job Alerts</span>
                <div className="w-10 h-5 bg-blue-600 rounded-full relative">
                  <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
