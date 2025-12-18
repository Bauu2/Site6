import { Code, Bot, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ServicesProps {
  navigateWithLoading?: (path: string) => void;
}

export function Services({ navigateWithLoading }: ServicesProps) {
  const services = [
    {
      icon: Code,
      title: 'Web Development',
      path: '/web-development',
      description:
        'Fast, professional websites that convert visitors into customers and deliver exceptional user experiences across all devices.',
    },
    {
      icon: Bot,
      title: 'AI Customer Support',
      path: '/ai-customer-support',
      description:
        'Automate your customer support with AI chatbots and virtual assistants for 24/7 availability.',
    },
    {
      icon: Sparkles,
      title: 'AI Solutions',
      path: '/ai-solutions',
      description:
        'We offer custom AI solutions to automate tasks, improve efficiency, and gain insights from your data.',
    },
  ];

  return (
    <section id="services" className="relative py-24 bg-gray-50 dark:bg-gray-800/50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white">
          Our Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
              onClick={() => navigateWithLoading?.(service.path)}
            >
              <service.icon className="w-12 h-12 text-blue-600 dark:text-blue-500 mb-4" />
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                {service.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
