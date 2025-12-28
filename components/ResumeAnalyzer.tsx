
import React, { useState } from 'react';
import { matchResumeToJob } from '../services/geminiService';

const ResumeAnalyzer: React.FC = () => {
  const [resumeText, setResumeText] = useState('');
  const [jobText, setJobText] = useState('');
  const [analysis, setAnalysis] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleDiagnostic = async () => {
    if (!resumeText.trim() || !jobText.trim() || isLoading) return;
    setIsLoading(true);
    try {
      const result = await matchResumeToJob(resumeText, jobText);
      setAnalysis(result);
    } catch (err) {
      console.error(err);
      alert('Analysis failed. Ensure your Gemini API Key is active.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 py-6 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="text-center space-y-3">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">AI Resume Diagnostic</h2>
        <p className="text-slate-500 max-w-2xl mx-auto">Find the "Rejection Root" in seconds. We compare your resume against real JDs and tell you exactly what to learn to bridge the gap.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
             <h3 className="font-bold text-slate-800 flex items-center gap-2">📄 Your Current Resume</h3>
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Module 1.1</span>
          </div>
          <textarea
            className="w-full h-72 bg-slate-50 border border-slate-200 rounded-3xl p-6 text-sm focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all resize-none font-medium text-slate-600"
            placeholder="Paste your resume text here (PDF content)..."
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
          />
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
             <h3 className="font-bold text-slate-800 flex items-center gap-2">🎯 Target Job Description</h3>
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Module 1.2</span>
          </div>
          <textarea
            className="w-full h-72 bg-slate-50 border border-slate-200 rounded-3xl p-6 text-sm focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all resize-none font-medium text-slate-600"
            placeholder="Paste the job requirements from LinkedIn/Indeed..."
            value={jobText}
            onChange={(e) => setJobText(e.target.value)}
          />
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={handleDiagnostic}
          disabled={isLoading || !resumeText || !jobText}
          className="group bg-slate-900 text-white px-12 py-6 rounded-full font-black text-lg hover:bg-blue-600 disabled:opacity-50 transition-all flex items-center gap-4 shadow-2xl shadow-blue-500/10 active:scale-95"
        >
          {isLoading ? (
            <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
          ) : 'Audit Rejection Risks'}
          <span className="group-hover:translate-x-1 transition-transform">🚀</span>
        </button>
      </div>

      {analysis && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Diagnostic Sidebar */}
          <div className="space-y-6">
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-lg text-center relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 opacity-50" />
               <div className="relative">
                 <div className="text-5xl font-black text-blue-600 mb-2">{analysis.score}%</div>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Readiness Score</p>
               </div>
            </div>

            <div className="bg-rose-50 p-8 rounded-[2.5rem] border border-rose-100">
               <h4 className="font-black text-rose-900 mb-4 text-xs uppercase tracking-widest">Recruiter's Rejection Roots</h4>
               <ul className="space-y-3">
                 {analysis.rejectionRisks.map((risk: string, i: number) => (
                   <li key={i} className="flex gap-3 text-xs text-rose-800 font-bold leading-relaxed">
                     <span className="shrink-0">✖</span>
                     {risk}
                   </li>
                 ))}
               </ul>
            </div>
          </div>

          {/* Main Bridge Roadmap */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl">
               <h3 className="text-xl font-black mb-8 flex items-center gap-4">
                 <span className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-lg">✨</span>
                 Your "Bridge-the-Gap" Roadmap
               </h3>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                 {analysis.skillGaps.map((gap: any, i: number) => (
                   <div key={i} className="bg-slate-800/50 p-6 rounded-3xl border border-slate-700/50 hover:border-blue-500/50 transition-colors">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest">{gap.gapType} Gap</span>
                        <span className="text-[10px] font-bold text-emerald-400">{gap.impactOnMatch} match</span>
                      </div>
                      <h5 className="font-bold text-lg mb-1">{gap.skill}</h5>
                      <p className="text-[10px] text-slate-400 leading-relaxed">Closing this gap is critical for {gap.gapType === 'Technical' ? 'coding rounds' : 'cultural fit'}.</p>
                   </div>
                 ))}
               </div>

               <div className="space-y-4">
                 <p className="text-xs font-bold text-slate-500 uppercase tracking-widest px-2">Next Steps to Placement</p>
                 {analysis.bridgeRoadmap.map((step: any, i: number) => (
                   <div key={i} className="flex items-start gap-6 p-6 rounded-3xl bg-slate-800/30 border border-slate-800 hover:bg-slate-800/60 transition-colors group">
                     <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-black text-slate-400 shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">{i+1}</div>
                     <div className="space-y-2">
                       <h6 className="font-bold text-slate-100">{step.step}</h6>
                       <div className="flex flex-wrap gap-2">
                         <button className="px-3 py-1.5 bg-blue-600/20 text-blue-400 text-[10px] font-black rounded-lg hover:bg-blue-600 hover:text-white transition-all">🎓 {step.learningPathSuggestion}</button>
                         <button className="px-3 py-1.5 bg-emerald-600/20 text-emerald-400 text-[10px] font-black rounded-lg hover:bg-emerald-600 hover:text-white transition-all">🎙️ {step.mockInterviewFocus}</button>
                       </div>
                     </div>
                   </div>
                 ))}
               </div>
            </div>
            
            <div className="flex justify-center">
              <button className="flex items-center gap-3 text-slate-400 font-bold hover:text-blue-600 transition-colors py-4">
                <span>View Full Industry Skill Path</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeAnalyzer;
