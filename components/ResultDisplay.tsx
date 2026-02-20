
import React from 'react';
import { User, CreditCard, ShieldCheck, Info, Database, AlertTriangle, CheckCircle2, Globe, ExternalLink } from 'lucide-react';
import { RecognitionResult, RecognitionType } from '../types';

interface ResultDisplayProps {
  result: RecognitionResult | null;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="glass rounded-[2.5rem] p-16 flex flex-col items-center justify-center text-center text-slate-400 border border-dashed border-slate-800 bg-slate-900/10">
        <div className="p-6 bg-slate-900/60 rounded-[2rem] mb-6 border border-white/5 shadow-2xl ring-1 ring-white/10">
          <ShieldCheck size={48} className="text-slate-700" />
        </div>
        <h3 className="text-xl font-black text-white mb-2 tracking-tight">Intelligence Module Idle</h3>
        <p className="text-sm max-w-[320px] leading-relaxed font-medium text-slate-500">Deploy high-resolution visual input to begin automated identification and database synchronization.</p>
      </div>
    );
  }

  const isFaceMode = result.type === RecognitionType.FACE;

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-8 duration-700">
      {/* Target Match Header */}
      {result.matches.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {result.matches.map((match, idx) => (
            <div key={idx} className={`glass rounded-[2rem] p-6 flex items-center gap-6 border-l-[6px] shadow-2xl transition-all duration-500 hover:scale-[1.03] hover:shadow-blue-500/10 ${
              match.entry.status === 'FLAGGED' ? 'border-red-500 bg-red-500/5' : 
              match.entry.status === 'AUTHORIZED' ? 'border-green-500 bg-green-500/5' : 'border-blue-500 bg-blue-500/5'
            }`}>
              <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-950 flex-shrink-0 border-2 border-white/10 shadow-lg">
                 {match.entry.type === 'PERSON' ? (
                   <img src={match.entry.avatar} className="w-full h-full object-cover" alt={match.entry.identifier} />
                 ) : (
                   <div className="w-full h-full flex items-center justify-center">
                     <Database className={match.entry.status === 'FLAGGED' ? 'text-red-400' : 'text-blue-400'} size={32} />
                   </div>
                 )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${
                      match.entry.status === 'FLAGGED' ? 'bg-red-500/20 text-red-400 border-red-500/20' : 
                      match.entry.status === 'AUTHORIZED' ? 'bg-green-500/20 text-green-400 border-green-500/20' : 'bg-blue-500/20 text-blue-400 border-blue-500/20'
                    }`}>
                      {match.entry.status}
                    </span>
                    <CheckCircle2 size={14} className={match.entry.status === 'AUTHORIZED' ? 'text-green-500' : 'text-blue-500'} />
                  </div>
                  {match.entry.status === 'FLAGGED' && <AlertTriangle size={20} className="text-red-500 animate-pulse" />}
                </div>
                <h4 className="text-2xl font-black text-white truncate leading-none mb-1">{match.entry.identifier}</h4>
                <p className="text-xs text-slate-400 truncate uppercase font-bold tracking-tight">{match.entry.details}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-6 bg-slate-900/20 rounded-[2rem] border border-white/5 flex items-center justify-center gap-4 border-l-4 border-slate-700">
           <AlertTriangle size={20} className="text-slate-500" />
           <p className="text-sm font-black text-slate-400 tracking-widest uppercase">No Local Database Matches Encountered</p>
        </div>
      )}

      {/* Web Grounding Sources */}
      {result.sources && result.sources.length > 0 && (
        <div className="glass rounded-[2rem] p-6 border-l-[6px] border-blue-400 bg-blue-500/5">
          <div className="flex items-center gap-2 mb-4">
            <Globe size={18} className="text-blue-400" />
            <h4 className="text-xs font-black uppercase tracking-widest text-blue-400">Public Intelligence (Internet Results)</h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {result.sources.map((source, idx) => (
              <a 
                key={idx} 
                href={source.uri} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 bg-slate-900/50 rounded-xl border border-white/5 hover:bg-slate-800 transition-colors group"
              >
                <span className="text-[11px] font-bold text-slate-300 truncate mr-2">{source.title}</span>
                <ExternalLink size={14} className="text-slate-500 group-hover:text-blue-400" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Analysis Details Panel */}
      <div className="glass rounded-[2.5rem] p-8 border border-white/5 bg-slate-900/20 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
          {isFaceMode ? <User size={120} /> : <CreditCard size={120} />}
        </div>

        <div className="flex items-center gap-4 mb-10">
          <div className={`p-4 rounded-2xl ${isFaceMode ? 'bg-blue-500/10 text-blue-400' : 'bg-purple-500/10 text-purple-400'}`}>
            {isFaceMode ? <User size={24} /> : <CreditCard size={24} />}
          </div>
          <div>
            <h3 className="text-lg font-black uppercase tracking-[0.2em]">{isFaceMode ? 'Facial Biometric Analysis' : 'ANPR Digital Isolation'}</h3>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Confidence Rating: Optimal</p>
          </div>
        </div>

        <div className="space-y-6">
          {isFaceMode ? (
            result.faces.length === 0 ? (
              <p className="text-slate-500 italic text-center py-12 border-2 border-dashed border-white/5 rounded-3xl">No detectable facial geometry found in source frame.</p>
            ) : (
              result.faces.map((face, idx) => (
                <div key={idx} className="p-6 bg-slate-950/60 rounded-[2rem] border border-white/5 shadow-inner">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                    <div className="flex flex-col gap-2">
                        <span className={`text-xs font-black px-4 py-1.5 rounded-xl uppercase tracking-widest border w-fit ${
                          face.id === 'Unknown Subject' ? 'bg-slate-800 text-slate-500 border-white/5' : 'bg-blue-500/20 text-blue-400 border-blue-500/20'
                        }`}>
                          ID: {face.id}
                        </span>
                        {face.externalSource && (
                            <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest ml-1 flex items-center gap-1">
                                <Globe size={10} /> {face.externalSource}
                            </span>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Accuracy</span>
                      <span className="text-lg font-mono font-black text-white">{Math.round(face.confidence * 100)}%</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <AnalysisPoint label="Age Estimate" value={face.ageRange} />
                    <AnalysisPoint label="Affect" value={face.emotion} />
                    <AnalysisPoint label="Gender" value={face.gender} />
                    <AnalysisPoint label="Source" value={face.externalSource ? 'WEB' : (face.id === 'Unknown Subject' ? 'NEW' : 'LOCAL')} />
                  </div>
                </div>
              ))
            )
          ) : (
            result.plates.length === 0 ? (
              <p className="text-slate-500 italic text-center py-12 border-2 border-dashed border-white/5 rounded-3xl">No alphanumeric vehicle identifiers isolated.</p>
            ) : (
              result.plates.map((plate, idx) => (
                <div key={idx} className="p-8 bg-slate-950/60 rounded-[2rem] border border-white/5">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                    <div className="space-y-2">
                       <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em]">Isolated Text</span>
                       <h2 className="text-5xl font-mono font-black text-white tracking-[0.25em]">{plate.number}</h2>
                    </div>
                    <div className="bg-purple-500/10 px-6 py-4 rounded-2xl border border-purple-500/20 text-center">
                       <p className="text-[10px] font-black text-purple-400 uppercase tracking-widest mb-1">OCR Status</p>
                       <p className="text-xl font-black text-white uppercase">LOCKED</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <AnalysisPoint label="Region" value={plate.region} />
                    <AnalysisPoint label="Vehicle" value={plate.vehicleType} />
                    <AnalysisPoint label="Hue" value={plate.color} />
                  </div>
                </div>
              ))
            )
          )}
        </div>
      </div>

      {/* Summary Toast */}
      <div className="p-6 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-[2rem] border border-blue-500/20 shadow-2xl backdrop-blur-md">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-blue-500/20 rounded-lg">
            <Info className="text-blue-400" size={20} />
          </div>
          <h4 className="text-xs font-black uppercase tracking-[0.25em] text-blue-400">Analytic Intelligence Report</h4>
        </div>
        <p className="text-md text-slate-200 leading-relaxed font-semibold italic">{result.summary}</p>
      </div>
    </div>
  );
};

const AnalysisPoint = ({ label, value }: { label: string, value?: string }) => (
  <div className="bg-slate-900/40 p-4 rounded-2xl border border-white/5 hover:border-white/10 transition-colors group">
    <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest mb-1.5 group-hover:text-slate-400 transition-colors">{label}</p>
    <p className="text-slate-100 font-black truncate capitalize text-sm">{value || 'N/A'}</p>
  </div>
);
