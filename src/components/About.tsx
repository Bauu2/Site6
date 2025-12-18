import { CheckCircle } from 'lucide-react';

export function About() {
  const benefits = [
    'Modern, responsive design',
    'Lightning-fast performance',
    'SEO optimized',
    'Secure and scalable',
    'AI-powered automation',
    'Quick support',
  ];

  return (
    <section id="about" className="relative py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              Why Choose Us?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              We combine cutting-edge technology with creative design to deliver
              exceptional digital experiences that drive results.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3 justify-center md:justify-start">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <span className="text-gray-700 dark:text-gray-300">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
