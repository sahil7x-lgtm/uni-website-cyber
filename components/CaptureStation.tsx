
import React, { useRef, useState } from 'react';
import { RefreshCw, Upload, Image as ImageIcon, X } from 'lucide-react';

interface CaptureStationProps {
  onCapture: (base64: string) => void;
  isAnalyzing: boolean;
  title: string;
}

export const CaptureStation: React.FC<CaptureStationProps> = ({ onCapture, isAnalyzing, title }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreviewUrl(result);
        const base64 = result.split(',')[1];
        onCapture(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetUpload = () => {
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">{title}</h2>
      </div>

      <div className="relative w-full aspect-video rounded-3xl overflow-hidden glass shadow-2xl bg-slate-900/40 border-dashed border-2 border-white/5 group hover:border-blue-500/30 transition-all duration-500">
        <div className="h-full flex flex-col items-center justify-center">
          {previewUrl ? (
            <div className="relative w-full h-full group/preview">
              <img src={previewUrl} className="w-full h-full object-contain" alt="Preview" />
              {!isAnalyzing && (
                <button 
                  onClick={resetUpload}
                  className="absolute top-6 right-6 p-3 bg-red-500/80 hover:bg-red-500 text-white rounded-2xl transition-all shadow-xl backdrop-blur-md opacity-0 group-hover/preview:opacity-100 transform translate-y-2 group-hover/preview:translate-y-0"
                >
                  <X size={20} />
                </button>
              )}
              {isAnalyzing && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-950/60 backdrop-blur-md">
                  <div className="flex flex-col items-center gap-4">
                    <div className="relative">
                      <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <RefreshCw className="text-blue-500 animate-pulse" size={24} />
                      </div>
                    </div>
                    <span className="text-xs font-black tracking-[0.3em] text-white animate-pulse">ANALYZING BIOMETRICS</span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer group/label">
              <div className="p-8 bg-slate-800/50 rounded-[2.5rem] mb-6 border border-white/5 group-hover/label:scale-110 group-hover/label:bg-blue-600/10 group-hover/label:border-blue-500/20 transition-all duration-500 shadow-2xl">
                <ImageIcon size={48} className="text-slate-500 group-hover/label:text-blue-400 transition-colors" />
              </div>
              <h3 className="text-xl font-black text-white tracking-tight">Drop Source Image</h3>
              <p className="text-sm text-slate-500 mt-2 font-medium">Click to browse or drag & drop high-res footage</p>
              <input 
                type="file" 
                ref={fileInputRef}
                className="hidden" 
                accept="image/*" 
                onChange={handleFileUpload} 
              />
            </label>
          )}
        </div>
      </div>
    </div>
  );
};
