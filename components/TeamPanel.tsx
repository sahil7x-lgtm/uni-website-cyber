
import React from 'react';
import { Users, Award, Briefcase, ShieldCheck, Github, Linkedin, Mail } from 'lucide-react';

interface TeamMember {
  name: string;
  id: string;
  role: string;
  bio: string;
}

const TEAM: TeamMember[] = [
  { name: 'Ibrahim Nazir', id: '2211495', role: 'Start Up Manager', bio: 'Driving innovation and strategic growth for VisionSentinel Core.' },
  { name: 'Ahad Ejaz', id: '22114538', role: 'Project Manager', bio: 'Overseeing development lifecycles and cross-module synchronization.' },
  { name: 'Eisah Khan', id: '2204059', role: 'Quality Manager', bio: 'Ensuring neural network precision and system reliability standards.' },
  { name: 'Sahil Khan', id: '2304137', role: 'Risk Manager', bio: 'Mitigating biometric security vulnerabilities and data compliance.' },
  { name: 'Hashim Hussain', id: '2305329', role: 'Scheduling Manager', bio: 'Optimizing resource allocation and operational timelines.' },
];

export const TeamPanel: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-blue-600/10 text-blue-500 rounded-2xl border border-blue-500/20">
              <Users size={28} />
            </div>
            <span className="text-xs font-black uppercase tracking-[0.3em] text-blue-500">Division Zero One</span>
          </div>
          <h2 className="text-5xl font-black tracking-tight mb-4">GROUP 10 <span className="text-slate-700">/</span> TEAM</h2>
          <p className="text-slate-400 text-lg font-medium max-w-2xl leading-relaxed">
            The visionary engineers behind the VisionSentinel AI biometric security framework.
          </p>
        </div>
        <div className="bg-slate-900/40 px-6 py-4 rounded-3xl border border-white/5 backdrop-blur-md">
           <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Total Contributors</p>
           <p className="text-2xl font-black text-white">05 COMMANDS</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {TEAM.map((member, index) => (
          <div key={index} className="glass rounded-[2.5rem] p-8 border border-white/5 hover:border-blue-500/30 transition-all duration-500 group relative overflow-hidden bg-gradient-to-br from-slate-900/50 to-transparent">
            {/* Background ID Watermark */}
            <div className="absolute top-[-20px] right-[-20px] text-6xl font-black text-white/[0.03] select-none pointer-events-none group-hover:text-blue-500/[0.05] transition-colors duration-500">
              #{member.id.slice(-4)}
            </div>

            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center border border-white/10 text-blue-400 shadow-xl group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                <ShieldCheck size={32} />
              </div>
              <div>
                <h4 className="text-xl font-black text-white group-hover:text-blue-400 transition-colors">{member.name}</h4>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{member.id}</p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="p-1.5 bg-blue-500/10 text-blue-400 rounded-lg">
                  <Briefcase size={14} />
                </div>
                <span className="text-sm font-black text-slate-200 uppercase tracking-tight">{member.role}</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed font-medium min-h-[3rem]">
                {member.bio}
              </p>
            </div>

            <div className="flex items-center gap-3 pt-6 border-t border-white/5">
              <SocialIcon icon={<Linkedin size={16} />} />
              <SocialIcon icon={<Github size={16} />} />
              <SocialIcon icon={<Mail size={16} />} />
              <div className="ml-auto flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-lg shadow-green-500/50" />
                <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Active</span>
              </div>
            </div>
          </div>
        ))}
        
        {/* Placeholder for Recruitment or Mission Statement */}
        <div className="rounded-[2.5rem] p-8 border-2 border-dashed border-white/5 flex flex-col items-center justify-center text-center group hover:border-blue-500/20 transition-all cursor-pointer">
           <div className="p-4 bg-slate-900 rounded-3xl mb-4 group-hover:bg-blue-500/10 transition-colors">
              <Award size={32} className="text-slate-700 group-hover:text-blue-400" />
           </div>
           <h4 className="text-lg font-black text-slate-500 group-hover:text-white transition-colors">Visionary Future</h4>
           <p className="text-xs text-slate-600 mt-2 font-medium">Pushing the boundaries of biometric intelligence.</p>
        </div>
      </div>
      
      <div className="p-10 bg-blue-600/5 rounded-[3rem] border border-blue-500/10 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-500/5 blur-[100px] pointer-events-none" />
        <h3 className="text-2xl font-black mb-4 relative z-10">ENGINEERED FOR EXCELLENCE</h3>
        <p className="text-slate-400 max-w-xl mx-auto font-medium relative z-10 leading-relaxed">
          The development of VisionSentinel AI was driven by the collective expertise of Group 10, focusing on secure, high-performance recognition systems.
        </p>
      </div>
    </div>
  );
};

const SocialIcon = ({ icon }: { icon: React.ReactNode }) => (
  <button className="p-2.5 rounded-xl bg-slate-800/40 text-slate-500 hover:text-white hover:bg-slate-800 transition-all border border-white/5">
    {icon}
  </button>
);
