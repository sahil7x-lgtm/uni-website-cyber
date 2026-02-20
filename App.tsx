
import React, { useState } from 'react';
import { CaptureStation } from './components/CaptureStation';
import { ResultDisplay } from './components/ResultDisplay';
import { HistoryLog } from './components/HistoryLog';
import { AdminPanel } from './components/AdminPanel';
import { TeamPanel } from './components/TeamPanel';
import { Login } from './components/Login';
import { analyzeImage } from './services/geminiService';
import { RecognitionResult, RecognitionType, DatabaseEntry, RecognitionMatch, AnalysisMode } from './types';
import { 
  LayoutGrid, 
  Database, 
  Bell, 
  Settings, 
  LogOut, 
  Shield, 
  UserCircle, 
  CarFront, 
  ArrowRight,
  Home as HomeIcon,
  Search,
  Activity,
  Users
} from 'lucide-react';

const INITIAL_DB: DatabaseEntry[] = [
  { id: 'REC-001', type: 'PERSON', identifier: 'John Doe', status: 'AUTHORIZED', details: 'Chief Security Officer', avatar: 'https://i.pravatar.cc/150?u=john' },
  { id: 'REC-002', type: 'PERSON', identifier: 'Sarah Smith', status: 'AUTHORIZED', details: 'Facility Manager', avatar: 'https://i.pravatar.cc/150?u=sarah' },
  { id: 'REC-003', type: 'VEHICLE', identifier: 'ABC-1234', status: 'AUTHORIZED', details: 'Black Tesla Model 3' },
  { id: 'REC-004', type: 'VEHICLE', identifier: 'XYZ-9876', status: 'FLAGGED', details: 'Known offender vehicle - Red Sedan' },
  { id: 'REC-005', type: 'PERSON', identifier: 'Unknown Subject', status: 'FLAGGED', details: 'Unauthorized trespasser recorded on 05/22', avatar: 'https://i.pravatar.cc/150?u=unknown' },
  { id: 'REC-006', type: 'PERSON', identifier: 'Elon Musk', status: 'GUEST', details: 'VVIP Visitor scheduled for tech review', avatar: 'https://i.pravatar.cc/150?u=elon' },
];

type AppTab = 'home' | 'faces' | 'plates' | 'database' | 'team';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentResult, setCurrentResult] = useState<RecognitionResult | null>(null);
  const [history, setHistory] = useState<RecognitionResult[]>([]);
  const [notifications, setNotifications] = useState(0);
  const [dbEntries, setDbEntries] = useState<DatabaseEntry[]>(INITIAL_DB);

  if (!isAuthenticated) {
    return <Login onLogin={setIsAuthenticated} />;
  }

  const handleCapture = async (base64: string) => {
    if (activeTab === 'home' || activeTab === 'database' || activeTab === 'team') return;
    
    setIsAnalyzing(true);
    try {
      const mode: AnalysisMode = activeTab === 'faces' ? 'FACE' : 'PLATE';
      const knownPeople = dbEntries.filter(e => e.type === 'PERSON').map(e => e.identifier);
      const knownPlates = dbEntries.filter(e => e.type === 'VEHICLE').map(e => e.identifier);

      const response = await analyzeImage(base64, mode, knownPeople, knownPlates);
      
      const matches: RecognitionMatch[] = [];
      
      response.plates.forEach(p => {
        const found = dbEntries.find(e => 
          e.type === 'VEHICLE' && e.identifier.toUpperCase().includes(p.number.toUpperCase())
        );
        if (found) matches.push({ entry: found, type: 'PLATE' });
      });

      response.faces.forEach(f => {
        const found = dbEntries.find(e => 
          e.type === 'PERSON' && e.identifier.toLowerCase() === f.id.toLowerCase()
        );
        if (found) matches.push({ entry: found, type: 'FACE' });
      });
      
      const result: RecognitionResult = {
        timestamp: Date.now(),
        type: activeTab === 'faces' ? RecognitionType.FACE : RecognitionType.PLATE,
        faces: response.faces,
        plates: response.plates,
        summary: response.summary,
        imageUrl: base64,
        matches,
        sources: response.sources
      };

      setCurrentResult(result);
      setHistory(prev => [result, ...prev].slice(0, 50));
      
      if (result.matches.length > 0 || result.sources?.length) {
        setNotifications(prev => prev + 1);
      }
    } catch (err) {
      console.error("Analysis failed", err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const updateEntry = (updatedEntry: DatabaseEntry) => {
    setDbEntries(prev => prev.map(entry => entry.id === updatedEntry.id ? updatedEntry : entry));
  };

  const changeTab = (tab: AppTab) => {
    setActiveTab(tab);
    setCurrentResult(null);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveTab('home');
    setCurrentResult(null);
  };

  return (
    <div className="min-h-screen flex bg-[#020617] text-slate-50 overflow-hidden selection:bg-blue-500/30">
      {/* Sidebar Navigation */}
      <nav className="w-24 hidden lg:flex flex-col items-center py-10 border-r border-white/5 bg-slate-900/10 backdrop-blur-3xl z-30">
        <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[1.5rem] flex items-center justify-center shadow-2xl shadow-blue-500/20 mb-16 ring-1 ring-white/20">
          <Shield size={28} strokeWidth={2.5} className="text-white" />
        </div>
        
        <div className="flex-1 flex flex-col gap-8">
          <NavItem 
            icon={<HomeIcon size={24} />} 
            label="Home"
            active={activeTab === 'home'} 
            onClick={() => changeTab('home')} 
          />
          <NavItem 
            icon={<UserCircle size={24} />} 
            label="Faces"
            active={activeTab === 'faces'} 
            onClick={() => changeTab('faces')} 
          />
          <NavItem 
            icon={<CarFront size={24} />} 
            label="Plates"
            active={activeTab === 'plates'} 
            onClick={() => changeTab('plates')} 
          />
          <NavItem 
            icon={<Database size={24} />} 
            label="Registry"
            active={activeTab === 'database'} 
            onClick={() => changeTab('database')} 
          />
          <NavItem 
            icon={<Users size={24} />} 
            label="Team"
            active={activeTab === 'team'} 
            onClick={() => changeTab('team')} 
          />
          <div className="relative group">
            <NavItem icon={<Bell size={24} />} label="Alerts" />
            {notifications > 0 && (
              <span className="absolute -top-1 right-1 w-5 h-5 bg-red-600 rounded-full text-[10px] font-black flex items-center justify-center border-2 border-[#020617] shadow-lg shadow-red-500/40">
                {notifications}
              </span>
            )}
          </div>
        </div>

        <button 
          onClick={handleLogout}
          className="mt-auto p-4 text-slate-500 hover:text-red-400 transition-all duration-300"
        >
          <LogOut size={26} />
        </button>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Background Accents */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />

        {/* Header */}
        <header className="h-24 flex items-center justify-between px-10 border-b border-white/5 bg-slate-950/40 backdrop-blur-xl z-20">
          <div className="flex flex-col">
            <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
              VISION<span className="text-blue-500">SENTINEL</span>
            </h1>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-lg shadow-green-500/50" />
              <p className="text-[9px] text-slate-500 font-bold uppercase tracking-[0.3em]">AI Core Operational</p>
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-6 mr-6 border-r border-white/5 pr-8 hidden md:flex">
                <div className="text-right">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">System Load</p>
                    <div className="w-24 h-1.5 bg-slate-800 rounded-full mt-1 overflow-hidden">
                        <div className="h-full bg-blue-500 w-[45%]" />
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Active Links</p>
                    <p className="text-sm font-bold text-white">1,204</p>
                </div>
            </div>
            <div className="w-12 h-12 rounded-2xl border border-white/10 p-1 bg-slate-800/50">
              <img src="https://i.pravatar.cc/150?u=hq" className="w-full h-full object-cover rounded-xl" alt="HQ" />
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 lg:p-12 custom-scrollbar z-10">
          {activeTab === 'home' && (
            <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-700">
               <div className="mb-12">
                  <h2 className="text-4xl font-black mb-4 tracking-tight">Select Security Module</h2>
                  <p className="text-slate-400 text-lg font-medium max-w-2xl">Deploy advanced neural network models for real-time biometric tracking or vehicle identification.</p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Facial Recognition Module */}
                  <ModuleCard 
                    title="Facial Recognition"
                    description="Biometric identity core. Matches faces against local databases and searches the internet for public figure identification."
                    icon={<UserCircle size={48} />}
                    color="blue"
                    stats={["99.2% Accuracy", "60ms Latency"]}
                    onClick={() => changeTab('faces')}
                  />
                  
                  {/* Number Plate Recognition Module */}
                  <ModuleCard 
                    title="Number Plate Recognition"
                    description="ANPR Engine. High-speed alphanumeric extraction and vehicle classification for traffic management."
                    icon={<CarFront size={48} />}
                    color="purple"
                    stats={["98.5% Accuracy", "45ms Latency"]}
                    onClick={() => changeTab('plates')}
                  />
               </div>

               <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
                  <QuickLink icon={<Database />} title="Registry Database" count={dbEntries.length} onClick={() => changeTab('database')} />
                  <QuickLink icon={<Activity />} title="Recent Activities" count={history.length} />
                  <QuickLink icon={<Users />} title="Development Team" onClick={() => changeTab('team')} />
                  <QuickLink icon={<Search />} title="Search Archive" />
               </div>
            </div>
          )}

          {(activeTab === 'faces' || activeTab === 'plates') && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
              <div className="xl:col-span-8 space-y-10">
                <section className="animate-in fade-in slide-in-from-left-4 duration-700">
                  <CaptureStation 
                    title={activeTab === 'faces' ? 'BIOMETRIC SCANNING TERMINAL' : 'ANPR PLATE TRACKING TERMINAL'}
                    onCapture={handleCapture} 
                    isAnalyzing={isAnalyzing} 
                  />
                </section>

                <section className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
                  <ResultDisplay result={currentResult} />
                </section>
              </div>

              <div className="xl:col-span-4 h-full">
                <HistoryLog 
                  history={history} 
                  onSelect={setCurrentResult} 
                  onClear={() => setHistory([])} 
                />
              </div>
            </div>
          )}

          {activeTab === 'database' && (
            <AdminPanel entries={dbEntries} onUpdateEntry={updateEntry} />
          )}

          {activeTab === 'team' && (
            <TeamPanel />
          )}
        </div>
      </main>
    </div>
  );
};

const ModuleCard = ({ title, description, icon, color, stats, onClick }: any) => {
  const colorClasses = color === 'blue' 
    ? 'border-blue-500/20 hover:border-blue-500/50 from-blue-600/10' 
    : 'border-purple-500/20 hover:border-purple-500/50 from-purple-600/10';
  
  const iconColor = color === 'blue' ? 'text-blue-400' : 'text-purple-400';
  const glowColor = color === 'blue' ? 'bg-blue-500/20' : 'bg-purple-500/20';

  return (
    <button 
      onClick={onClick}
      className={`glass rounded-[3rem] p-10 text-left border-2 transition-all duration-500 group relative overflow-hidden bg-gradient-to-br to-transparent ${colorClasses}`}
    >
      <div className={`absolute top-[-20%] right-[-10%] w-64 h-64 blur-[100px] pointer-events-none rounded-full ${glowColor}`} />
      
      <div className={`p-6 rounded-[2rem] bg-slate-900/50 w-fit mb-8 group-hover:scale-110 transition-transform duration-500 border border-white/5 ${iconColor}`}>
        {icon}
      </div>

      <div className="relative z-10">
        <h3 className="text-3xl font-black mb-4 tracking-tight">{title}</h3>
        <p className="text-slate-400 font-medium mb-8 leading-relaxed">{description}</p>
        
        <div className="flex flex-wrap gap-3 mb-10">
          {stats.map((s: string, i: number) => (
            <span key={i} className="px-4 py-1.5 rounded-full bg-white/5 text-[10px] font-black uppercase tracking-widest border border-white/5">
              {s}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2 text-white font-black uppercase tracking-widest text-xs group-hover:gap-4 transition-all">
          Launch Module <ArrowRight size={16} />
        </div>
      </div>
    </button>
  );
};

const QuickLink = ({ icon, title, count, onClick }: any) => (
  <button 
    onClick={onClick}
    className="glass p-6 rounded-3xl border border-white/5 flex items-center justify-between group hover:border-white/10 transition-all"
  >
    <div className="flex items-center gap-4">
      <div className="p-3 bg-slate-800 rounded-2xl text-slate-400 group-hover:text-white transition-colors">
        {React.cloneElement(icon as React.ReactElement, { size: 20 })}
      </div>
      <span className="font-bold text-slate-300 group-hover:text-white">{title}</span>
    </div>
    {count !== undefined && (
      <span className="text-xs font-black bg-white/5 px-3 py-1 rounded-full text-slate-500 group-hover:text-blue-400">
        {count}
      </span>
    )}
  </button>
);

const NavItem: React.FC<{ icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-2 group transition-all duration-300 ${active ? 'scale-110' : 'hover:scale-105'}`}
  >
    <div className={`p-4 rounded-[1.25rem] transition-all duration-500 relative ${
      active 
        ? 'bg-blue-600 text-white shadow-2xl shadow-blue-600/30 ring-2 ring-blue-400/20' 
        : 'bg-slate-800/20 text-slate-500 hover:text-slate-200 hover:bg-slate-800/40'
    }`}>
      {icon}
      {active && (
        <div className="absolute left-[-28px] top-1/2 -translate-y-1/2 w-1.5 h-10 bg-blue-500 rounded-r-full shadow-lg shadow-blue-500 animate-in slide-in-from-left-2" />
      )}
    </div>
    <span className={`text-[9px] font-black uppercase tracking-[0.2em] transition-colors duration-300 ${
      active ? 'text-blue-400' : 'text-slate-600'
    }`}>
      {label}
    </span>
  </button>
);

export default App;
