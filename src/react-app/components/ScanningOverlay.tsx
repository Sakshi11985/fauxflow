import { Shield, Brain, Search, CheckCircle } from 'lucide-react';

interface ScanningOverlayProps {
  isScanning: boolean;
  progress: number;
  statusMessage: string;
}

export default function ScanningOverlay({ isScanning, progress, statusMessage }: ScanningOverlayProps) {
  if (!isScanning) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-blue-900/95 via-purple-900/95 to-indigo-900/95 backdrop-blur-md">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] animate-pulse" />
      </div>

      <div className="relative z-10 flex flex-col items-center space-y-8 px-4">
        {/* Rotating Rings Animation */}
        <div className="relative w-64 h-64">
          {/* Outer rotating ring */}
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-400 border-r-blue-400 animate-spin" />
          
          {/* Middle rotating ring */}
          <div className="absolute inset-4 rounded-full border-4 border-transparent border-t-purple-400 border-l-purple-400 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '2s' }} />
          
          {/* Inner rotating ring */}
          <div className="absolute inset-8 rounded-full border-4 border-transparent border-b-indigo-400 border-r-indigo-400 animate-spin" style={{ animationDuration: '3s' }} />
          
          {/* Center icon container */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              {/* Pulsing glow effect */}
              <div className="absolute inset-0 bg-blue-500/30 rounded-full animate-ping" />
              <div className="absolute inset-0 bg-purple-500/30 rounded-full animate-ping" style={{ animationDelay: '0.5s' }} />
              
              {/* Center icon */}
              <div className="relative bg-gradient-to-br from-blue-500 to-purple-600 p-6 rounded-full shadow-2xl">
                <Shield className="w-12 h-12 text-white animate-pulse" />
              </div>
            </div>
          </div>

          {/* Orbiting particles */}
          {[0, 1, 2, 3].map((index) => (
            <div
              key={index}
              className="absolute top-1/2 left-1/2 w-3 h-3 bg-blue-400 rounded-full"
              style={{
                animation: `orbit ${2 + index * 0.5}s linear infinite`,
                animationDelay: `${index * 0.25}s`,
              }}
            />
          ))}
        </div>

        {/* Progress Bar */}
        <div className="w-full max-w-md">
          <div className="bg-white/10 backdrop-blur-sm rounded-full h-3 overflow-hidden border border-white/20">
            <div
              className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 transition-all duration-500 ease-out relative overflow-hidden"
              style={{ width: `${progress}%` }}
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
            </div>
          </div>
          
          {/* Progress percentage */}
          <div className="flex items-center justify-between mt-2 px-2">
            <span className="text-white/80 text-sm font-medium">{Math.round(progress)}%</span>
            <span className="text-white/60 text-xs">Scanning...</span>
          </div>
        </div>

        {/* Status Messages */}
        <div className="text-center space-y-4">
          <h3 className="text-2xl font-bold text-white animate-pulse">
            {statusMessage}
          </h3>
          
          {/* Stage Indicators */}
          <div className="flex items-center justify-center space-x-4 text-white/80">
            <div className={`flex items-center space-x-2 transition-opacity ${progress >= 20 ? 'opacity-100' : 'opacity-30'}`}>
              <Search className={`w-5 h-5 ${progress >= 20 ? 'animate-bounce' : ''}`} />
              <span className="text-sm">Extracting</span>
              {progress >= 20 && <CheckCircle className="w-4 h-4 text-green-400" />}
            </div>
            
            <div className={`flex items-center space-x-2 transition-opacity ${progress >= 50 ? 'opacity-100' : 'opacity-30'}`}>
              <Brain className={`w-5 h-5 ${progress >= 50 ? 'animate-bounce' : ''}`} />
              <span className="text-sm">Analyzing</span>
              {progress >= 50 && <CheckCircle className="w-4 h-4 text-green-400" />}
            </div>
            
            <div className={`flex items-center space-x-2 transition-opacity ${progress >= 80 ? 'opacity-100' : 'opacity-30'}`}>
              <Shield className={`w-5 h-5 ${progress >= 80 ? 'animate-bounce' : ''}`} />
              <span className="text-sm">Verifying</span>
              {progress >= 80 && <CheckCircle className="w-4 h-4 text-green-400" />}
            </div>
          </div>
        </div>

        {/* Scanning wave effect */}
        <div className="absolute bottom-0 left-0 right-0 h-1 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-transparent via-blue-400 to-transparent animate-wave" />
        </div>
      </div>

      <style>{`
        @keyframes orbit {
          from {
            transform: translate(-50%, -50%) rotate(0deg) translateX(6rem) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg) translateX(6rem) rotate(-360deg);
          }
        }
        
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        
        @keyframes wave {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        
        .animate-wave {
          animation: wave 2s infinite;
        }
      `}</style>
    </div>
  );
}
