
import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import OpportunityHub from './components/JobBoard';
import Assistant from './components/Assistant';
import ResumeStudio from './components/ResumeStudio';
import PlacementEngine from './pages/PlacementEngine';
import InterviewArena from './pages/InterviewArena';
import AssessmentCenter from './pages/AssessmentCenter';
import ProfileView from './components/ProfileView';

const SplineScene = ({ scene }: { scene: string }) => {
  return (
    <div className="w-full h-full relative">
      <spline-viewer url={scene} className="w-full h-full" />
    </div>
  );
};

const OnboardingView = ({ onFinish }: { onFinish: () => void }) => {
  const [step, setStep] = useState(0);
  const steps = [
    { 
      title: "Break the Placement Crisis", 
      desc: "From 'I don't know anything' to 'Job-ready for top tech.' Your transformation starts here.",
      visual: "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
    },
    { 
      title: "Define Your Goal", 
      desc: "Tell us your target role and salary package. We'll build the roadmap to get you there.",
      visual: "https://prod.spline.design/6Wq1Q7YAnWfEL7is/scene.splinecode"
    },
    { 
      title: "Skill Audit Active", 
      desc: "Your Career Operating System is initializing. We're matching your profile to current market JDs.",
      visual: "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
    }
  ];

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 flex overflow-hidden">
      <div className="hidden lg:block w-3/5 relative bg-slate-950">
        <div className="absolute inset-0 opacity-40">
           <SplineScene scene={steps[step].visual} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-slate-950 pointer-events-none" />
        <div className="absolute bottom-12 left-12 p-8 glass rounded-[3rem] border border-white/10 animate-bounce duration-[3000ms]">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
            <span className="text-xs font-black uppercase text-slate-300 tracking-[0.2em]">Live Analysis</span>
          </div>
          <p className="text-2xl font-black text-white">Market Trend: Full Stack @ 12 LPA</p>
        </div>
      </div>

      <div className="w-full lg:w-2/5 flex flex-col items-center justify-center p-12 relative overflow-hidden bg-slate-950">
        <div className="absolute top-[-20%] left-[-20%] w-[140%] h-[140%] bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1),transparent_70%)] pointer-events-none" />
        <div className="max-w-md w-full relative z-10 space-y-12">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
               <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-2xl font-black shadow-2xl">P</div>
               <div className="h-0.5 flex-1 bg-slate-800"></div>
            </div>
            <h1 className="text-5xl font-black text-white leading-tight tracking-tight">{steps[step].title}</h1>
            <p className="text-slate-400 text-lg font-medium leading-relaxed">{steps[step].desc}</p>
          </div>

          <div className="space-y-6">
            {step === 1 && (
              <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="group">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-3 block group-focus-within:text-blue-500 transition-colors">Target Role</label>
                  <input type="text" placeholder="e.g. Frontend Engineer" className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-5 text-white focus:ring-2 focus:ring-blue-600 outline-none transition-all glass" />
                </div>
              </div>
            )}
            <div className="flex gap-4">
              {step > 0 && (
                <button onClick={() => setStep(step - 1)} className="px-10 py-5 bg-slate-900 text-slate-400 rounded-3xl font-bold border border-slate-800">Back</button>
              )}
              <button onClick={() => step === 2 ? onFinish() : setStep(step + 1)} className="flex-1 px-10 py-5 bg-blue-600 text-white rounded-3xl font-black text-lg shadow-2xl active:scale-95 transition-all">
                {step === 2 ? "Initialize OS" : "Next Step"}
              </button>
            </div>
          </div>
          <div className="flex gap-2">
            {steps.map((_, i) => (
              <div key={i} className={`h-1.5 flex-1 rounded-full transition-all duration-700 ${i <= step ? 'bg-blue-600 w-3' : 'bg-slate-800'}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [onboarded, setOnboarded] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('onboarded_solver')) setOnboarded(true);
  }, []);

  const finishOnboarding = () => {
    localStorage.setItem('onboarded_solver', 'true');
    setOnboarded(true);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'jobs': return <OpportunityHub />;
      case 'assistant': return <Assistant />;
      case 'resume': return <ResumeStudio />;
      case 'placement': return <PlacementEngine />;
      case 'interviews': return <InterviewArena />;
      case 'assessments': return <AssessmentCenter />;
      case 'profile': return <ProfileView />;
      default: return <Dashboard />;
    }
  };

  return (
    <>
      {!onboarded && <OnboardingView onFinish={finishOnboarding} />}
      <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
        <div className="max-w-[1600px] mx-auto pb-20">{renderContent()}</div>
      </Layout>
    </>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<React.StrictMode><App /></React.StrictMode>);
