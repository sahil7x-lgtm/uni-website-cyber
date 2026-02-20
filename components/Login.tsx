
import React, { useState } from 'react';
import { Shield, Lock, User, ArrowRight, ShieldAlert } from 'lucide-react';

interface LoginProps {
  onLogin: (success: boolean) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(false);
    setLoading(true);

    // Simulated secure delay for tech feel
    setTimeout(() => {
      if (username === 'admin' && password === 'admin') {
        onLogin(true);
      } else {
        setError(true);
        setLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#020617] relative overflow-hidden p-6">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 left-1/4 w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none animate-pulse delay-700" />
      
      {/* Matrix-like Scanning Line */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="h-[1px] w-full bg-blue-500/50 absolute top-1/2 animate-[scan_4s_linear_infinite]" />
      </div>

      <div className="w-full max-w-md relative z-10 animate-in fade-in zoom-in duration-700">
        <div className="glass rounded-[3rem] p-10 border border-white/10 shadow-2xl relative overflow-hidden">
          {/* Form Header */}
          <div className="text-center mb-10">
            <div className="inline-flex p-5 rounded-[2rem] bg-gradient-to-br from-blue-600 to-indigo-700 shadow-2xl shadow-blue-500/20 mb-6 ring-1 ring-white/20">
              <Shield size={40} className="text-white" strokeWidth={2.5} />
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white mb-2">VISION<span className="text-blue-500">SENTINEL</span></h1>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.3em]">Neural Security Protocol v3.0</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2 group">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Access ID</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors" size={18} />
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter Username"
                  className="w-full pl-12 pr-4 py-4 bg-slate-900/50 border border-white/10 rounded-2xl text-sm focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-700 text-white"
                  required
                />
              </div>
            </div>

            <div className="space-y-2 group">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Secure Key</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-500 transition-colors" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Password"
                  className="w-full pl-12 pr-4 py-4 bg-slate-900/50 border border-white/10 rounded-2xl text-sm focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-700 text-white"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-xs font-bold animate-in slide-in-from-top-2">
                <ShieldAlert size={16} /> Access Denied: Invalid Credentials
              </div>
            )}

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-800 disabled:text-slate-500 rounded-2xl text-sm font-black text-white transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-600/20 active:scale-[0.98]"
            >
              {loading ? (
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  INITIALIZING SECURE LINK...
                </div>
              ) : (
                <>AUTHENTICATE ACCESS <ArrowRight size={18} /></>
              )}
            </button>
          </form>

          <div className="mt-10 pt-6 border-t border-white/5 text-center">
            <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">
              Encrypted Session via RSA-4096 / AES-256
            </p>
          </div>
        </div>
        
        <p className="text-center mt-8 text-slate-600 text-[10px] font-bold uppercase tracking-[0.2em]">
          Restricted System. Unauthorized access is monitored.
        </p>
      </div>
    </div>
  );
};
