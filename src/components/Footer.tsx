import { Code2 } from 'lucide-react';
import { useState } from 'react';
import { PrivacyPolicy } from './PrivacyPolicy';

export function Footer() {
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);

  return (
    <>
      <footer className="relative bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <Code2 className="w-8 h-8 text-blue-500" />
              <span className="text-2xl font-bold">
                bau<span className="text-blue-500">.digital</span>
              </span>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-4">
              <button
                onClick={() => setShowPrivacyPolicy(true)}
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                Privacy Policy
              </button>
              <p className="text-gray-400 text-sm">
                &copy; 2024 bau.digital. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
      
      <PrivacyPolicy 
        isOpen={showPrivacyPolicy} 
        onClose={() => setShowPrivacyPolicy(false)} 
      />
    </>
  );
}
