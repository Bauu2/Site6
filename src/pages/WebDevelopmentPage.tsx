import { ArrowLeft, Code, Smartphone, Globe, Zap, Shield, Palette } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { FAQ } from '../components/FAQ';
import { webDevelopmentSchema, faqSchema, breadcrumbSchema } from '../utils/seoSchemas';

export function WebDevelopmentPage() {
  const faqs = [
    {
      question: 'How long does it take to build a custom website?',
      answer: 'Timeline varies based on project complexity. A basic website typically takes 2-4 weeks, while complex web applications can take 8-12 weeks or more. We provide detailed timelines during the discovery phase.'
    },
    {
      question: 'What technologies do you use for web development?',
      answer: 'We use modern technologies including React, Next.js, Node.js, TypeScript, and Tailwind CSS for frontend development, and Supabase, PostgreSQL, and MongoDB for backend solutions. We choose the best stack for each project.'
    },
    {
      question: 'Do you provide website maintenance after launch?',
      answer: 'Yes, we offer ongoing maintenance and support packages including updates, security patches, performance optimization, and feature enhancements to keep your website running smoothly.'
    },
    {
      question: 'Will my website be mobile-friendly?',
      answer: 'Absolutely. All our websites are built with a mobile-first approach, ensuring they look perfect and function flawlessly on all devices including smartphones, tablets, and desktops.'
    },
    {
      question: 'Can you redesign my existing website?',
      answer: 'Yes, we specialize in website redesigns. We can modernize your existing site while preserving your brand identity and improving user experience, performance, and SEO.'
    },
    {
      question: 'Do you provide SEO services?',
      answer: 'All our websites are built with SEO best practices including semantic HTML, optimized meta tags, fast loading times, and proper structured data to help you rank better in search engines.'
    }
  ];

  const breadcrumbs = [
    { name: 'Home', url: 'https://bau.digital' },
    { name: 'Web Development', url: 'https://bau.digital/web-development' }
  ];

  const handleScrollToFeatures = () => {
    const featuresSection = document.querySelector('.features-section');
    if (featuresSection) {
      const headerHeight = 80;
      const targetPosition = featuresSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  const features = [
    {
      icon: Smartphone,
      title: 'Responsive Design',
      description: 'Mobile-first approach ensuring your website looks perfect on all devices and screen sizes.'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Optimized performance with fast loading times and smooth user interactions.'
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Built with security best practices and reliable hosting solutions.'
    },
    {
      icon: Palette,
      title: 'Custom Design',
      description: 'Unique, brand-focused designs tailored to your business needs and goals.'
    },
    {
      icon: Globe,
      title: 'SEO Optimized',
      description: 'Search engine optimized to help your business get discovered online.'
    },
    {
      icon: Code,
      title: 'Modern Technology',
      description: 'Built with the latest web technologies and frameworks for scalability.'
    }
  ];


  return (
    <div className="pt-20">
      <SEO
        title="Custom Web Development Services | Responsive Websites & Web Apps | bau.digital"
        description="Professional custom web development services including responsive websites, e-commerce platforms, and SaaS applications. Modern, fast, secure solutions built with React, Next.js, and Node.js."
        keywords="web development services, custom web applications, responsive website design, e-commerce development, SaaS development, React development, Next.js, modern web design"
        schema={{
          '@context': 'https://schema.org',
          '@graph': [webDevelopmentSchema, faqSchema(faqs), breadcrumbSchema(breadcrumbs)]
        }}
      />
      {/* Hero Section */}
      <section className="relative py-24">
        <div className="container mx-auto px-6">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-500 hover:text-blue-700 dark:hover:text-blue-400 transition-colors mb-8"
            onClick={() => window.scrollTo(0, 0)}
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
          
          <div className="max-w-4xl mx-auto text-center">
            <Code className="w-16 h-16 text-blue-600 dark:text-blue-500 mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900 dark:text-white">
              Websites That Actually Work
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto">
              Fast, professional websites that convert visitors into customers 
              and deliver exceptional user experiences across all devices.
            </p>
            <button
              onClick={handleScrollToFeatures}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              Start Your Project
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section py-24 bg-gray-50 dark:bg-gray-800/50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white">
            What We Offer
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <feature.icon className="w-12 h-12 text-blue-600 dark:text-blue-500 mb-4" />
                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQ items={faqs} />

      {/* CTA Section */}
      <section className="py-24 bg-blue-600 dark:bg-blue-700">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready to Build Your Website?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss your project and create a web solution that exceeds your expectations.
          </p>
          <Link
            to="/?contact=true"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            Get In Touch
          </Link>
        </div>
      </section>
    </div>
  );
}