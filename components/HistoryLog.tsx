
import React from 'react';
import { History, ExternalLink, Trash2 } from 'lucide-react';
import { RecognitionResult } from '../types';

interface HistoryLogProps {
  history: RecognitionResult[];
  onSelect: (result: RecognitionResult) => void;
  onClear: () => void;
}

export const HistoryLog: React.FC<HistoryLogProps> = ({ history, onSelect, onClear }) => {
  return (
    <div className="glass rounded-2xl flex flex-col h-full overflow-hidden">
      <div className="p-6 border-b border-white/10 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <History size={20} className="text-blue-400" />
          <h2 className="font-bold">Recent Activities</h2>
        </div>
        {history.length > 0 && (
          <button onClick={onClear} className="text-slate-500 hover:text-red-400 transition">
            <Trash2 size={16} />
          </button>
        )}
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-40 text-slate-500 text-sm">
            <p>No activity logged yet.</p>
          </div>
        ) : (
          history.map((item, idx) => (
            <div 
              key={idx} 
              onClick={() => onSelect(item)}
              className="p-3 bg-slate-800/40 rounded-xl border border-white/5 hover:border-blue-500/50 cursor-pointer transition group"
            >
              <div className="flex gap-3">
                <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-slate-700">
                  <img src={`data:image/jpeg;base64,${item.imageUrl}`} className="w-full h-full object-cover" alt="Log" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <p className="text-xs text-slate-400">
                      {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </p>
                    <ExternalLink size={12} className="text-slate-600 group-hover:text-blue-400" />
                  </div>
                  <p className="text-sm font-medium truncate text-slate-200 mt-1">
                    {item.plates.length > 0 ? item.plates[0].number : (item.faces.length > 0 ? `Face: ${item.faces[0].id}` : 'General Scene')}
                  </p>
                  <div className="flex gap-2 mt-1">
                    {item.plates.length > 0 && <span className="text-[10px] text-purple-400">PLATE</span>}
                    {item.faces.length > 0 && <span className="text-[10px] text-green-400">FACE</span>}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
