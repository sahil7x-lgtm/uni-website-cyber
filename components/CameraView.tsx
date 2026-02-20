
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Camera, RefreshCw, Circle } from 'lucide-react';

interface CameraViewProps {
  onCapture: (base64: string) => void;
  isAnalyzing: boolean;
}

export const CameraView: React.FC<CameraViewProps> = ({ onCapture, isAnalyzing }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startCamera = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setError(null);
    } catch (err) {
      setError('Could not access camera. Please check permissions.');
      console.error(err);
    }
  }, []);

  useEffect(() => {
    startCamera();
    return () => {
      stream?.getTracks().forEach(track => track.stop());
    };
  }, []);

  const captureFrame = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth;
        canvasRef.current.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        const base64 = canvasRef.current.toDataURL('image/jpeg', 0.8).split(',')[1];
        onCapture(base64);
      }
    }
  };

  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden glass shadow-2xl">
      {error ? (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center">
          <p className="text-red-400 mb-4">{error}</p>
          <button 
            onClick={startCamera}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center gap-2 transition"
          >
            <RefreshCw size={18} /> Retry
          </button>
        </div>
      ) : (
        <>
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            className="w-full h-full object-cover grayscale-[20%]"
          />
          <canvas ref={canvasRef} className="hidden" />
          
          {/* Scanning Animation UI */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/50 backdrop-blur px-3 py-1 rounded-full border border-white/10">
              <div className={`w-2 h-2 rounded-full ${isAnalyzing ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`} />
              <span className="text-xs font-medium tracking-wider uppercase">Live Feed</span>
            </div>
            
            <div className="absolute inset-8 border border-white/10 rounded-xl">
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-blue-500 rounded-tl-lg" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-blue-500 rounded-tr-lg" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-blue-500 rounded-bl-lg" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-blue-500 rounded-br-lg" />
              {isAnalyzing && <div className="scan-line" />}
            </div>
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4">
            <button
              onClick={captureFrame}
              disabled={isAnalyzing}
              className={`p-5 rounded-full shadow-lg transition transform active:scale-95 ${
                isAnalyzing 
                ? 'bg-gray-600 cursor-not-allowed' 
                : 'bg-white text-slate-900 hover:bg-blue-50'
              }`}
            >
              {isAnalyzing ? <RefreshCw className="animate-spin" size={28} /> : <Camera size={28} />}
            </button>
          </div>
        </>
      )}
    </div>
  );
};
