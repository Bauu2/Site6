import { useState } from 'react';

export function Hero() {
  const handleScrollToServices = () => {
    const servicesElement = document.getElementById('services');
    if (servicesElement) {
      const headerHeight = 80; // Account for fixed header
      const targetPosition = servicesElement.offsetTop - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-900 dark:text-white">
          Web Development &
          <br />
          <span className="text-blue-600 dark:text-blue-500">
            AI Automation
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto">
          We help businesses grow with cutting-edge web solutions and AI-powered
          automation.
        </p>
        <button 
          onClick={handleScrollToServices}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl"
        >
          Get Started
        </button>
      </div>
    </section>
  );
}
