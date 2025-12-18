import { useEffect, useState } from 'react';
import { Code2 } from 'lucide-react';

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [currentText, setCurrentText] = useState(0);
  
  const loadingTexts = [
    'Initializing digital magic...',
    'Crafting beautiful experiences...',
    'Loading AI-powered solutions...',
    'Preparing your journey...',
    'Almost ready!'
  ];

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 200);

    const textInterval = setInterval(() => {
      setCurrentText(prev => (prev + 1) % loadingTexts.length);
    }, 800);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 flex items-center justify-center">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-30 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Main loading content */}
      <div className="relative z-10 text-center">
        {/* Logo with pulse animation */}
        <div className="mb-8 relative">
          <div className="absolute inset-0 bg-blue-500 rounded-full blur-xl opacity-30 animate-ping" />
          <div className="relative bg-white/10 backdrop-blur-sm rounded-full p-6 border border-white/20">
            <Code2 className="w-16 h-16 text-blue-400 animate-spin" style={{ animationDuration: '3s' }} />
          </div>
        </div>

        {/* Brand name with typewriter effect */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-2">
            <span className="inline-block animate-bounce" style={{ animationDelay: '0s' }}>b</span>
            <span className="inline-block animate-bounce" style={{ animationDelay: '0.1s' }}>a</span>
            <span className="inline-block animate-bounce" style={{ animationDelay: '0.2s' }}>u</span>
            <span className="text-blue-400 inline-block animate-bounce" style={{ animationDelay: '0.3s' }}>.</span>
            <span className="text-blue-400 inline-block animate-bounce" style={{ animationDelay: '0.4s' }}>d</span>
            <span className="text-blue-400 inline-block animate-bounce" style={{ animationDelay: '0.5s' }}>i</span>
            <span className="text-blue-400 inline-block animate-bounce" style={{ animationDelay: '0.6s' }}>g</span>
            <span className="text-blue-400 inline-block animate-bounce" style={{ animationDelay: '0.7s' }}>i</span>
            <span className="text-blue-400 inline-block animate-bounce" style={{ animationDelay: '0.8s' }}>t</span>
            <span className="text-blue-400 inline-block animate-bounce" style={{ animationDelay: '0.9s' }}>a</span>
            <span className="text-blue-400 inline-block animate-bounce" style={{ animationDelay: '1s' }}>l</span>
          </h1>
        </div>

        {/* Loading text with fade transition */}
        <div className="mb-8 h-8">
          <p className="text-xl text-blue-200 animate-pulse transition-opacity duration-500">
            {loadingTexts[currentText]}
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-80 max-w-sm mx-auto">
          <div className="bg-white/10 rounded-full h-2 overflow-hidden backdrop-blur-sm border border-white/20">
            <div 
              className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full transition-all duration-300 ease-out relative"
              style={{ width: `${Math.min(progress, 100)}%` }}
            >
              <div className="absolute inset-0 bg-white/30 animate-pulse" />
            </div>
          </div>
          <p className="text-blue-300 text-sm mt-2 font-mono">
            {Math.min(Math.round(progress), 100)}%
          </p>
        </div>

        {/* Floating elements */}
        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-blue-400 rounded-full animate-bounce opacity-60" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-blue-300 rounded-full animate-bounce opacity-60" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-1/4 left-1/3 w-5 h-5 bg-blue-500 rounded-full animate-bounce opacity-60" style={{ animationDelay: '1.5s' }} />
      </div>
    </div>
  );
}