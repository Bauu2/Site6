import { ArrowLeft, Bot, MessageCircle, Clock, Users, BarChart, Headphones } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { FAQ } from '../components/FAQ';
import { aiCustomerSupportSchema, faqSchema, breadcrumbSchema } from '../utils/seoSchemas';

export function AiCustomerSupportPage() {
  const faqs = [
    {
      question: 'How accurate are AI chatbots in handling customer inquiries?',
      answer: 'Our AI chatbots achieve 85-95% accuracy in handling common customer inquiries. They are trained on your specific business data and continuously learn from interactions to improve response quality over time.'
    },
    {
      question: 'Can AI chatbots handle multiple languages?',
      answer: 'Yes, our AI customer support solutions support multiple languages including English, Spanish, French, German, and many others. The AI can detect the language and respond appropriately.'
    },
    {
      question: 'What happens when the AI cannot answer a question?',
      answer: 'When the AI encounters a complex query it cannot handle confidently, it seamlessly transfers the conversation to a human agent along with the full context of the conversation.'
    },
    {
      question: 'How long does it take to implement AI customer support?',
      answer: 'Implementation typically takes 3-6 weeks depending on complexity. This includes training the AI on your data, integration with existing systems, testing, and deployment.'
    },
    {
      question: 'Can the AI chatbot integrate with our existing CRM?',
      answer: 'Yes, our AI customer support solutions can integrate with most popular CRM and helpdesk platforms through APIs and webhooks. We support both cloud-based and on-premise systems.'
    },
    {
      question: 'How much can we save with AI customer support?',
      answer: 'Most businesses see 40-60% reduction in support costs by automating 70-80% of routine inquiries, while improving response times and customer satisfaction.'
    }
  ];

  const breadcrumbs = [
    { name: 'Home', url: 'https://bau.digital' },
    { name: 'AI Customer Support', url: 'https://bau.digital/ai-customer-support' }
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
      icon: Clock,
      title: '24/7 Availability',
      description: 'Your customers get instant support around the clock, even when your team is offline.'
    },
    {
      icon: MessageCircle,
      title: 'Natural Conversations',
      description: 'AI chatbots that understand context and provide human-like interactions.'
    },
    {
      icon: Users,
      title: 'Multi-language Support',
      description: 'Serve customers globally with support for multiple languages and regions.'
    },
    {
      icon: BarChart,
      title: 'Analytics & Insights',
      description: 'Track performance metrics and gain insights into customer behavior and needs.'
    },
    {
      icon: Headphones,
      title: 'Seamless Handoff',
      description: 'Smooth transition to human agents when complex issues require personal attention.'
    },
    {
      icon: Bot,
      title: 'Smart Learning',
      description: 'AI that learns from interactions and continuously improves response quality.'
    }
  ];

  const benefits = [
    'Reduce response time by 90%',
    'Handle 80% of common inquiries automatically',
    'Decrease support costs by up to 60%',
    'Improve customer satisfaction scores',
    'Scale support without hiring more staff',
    'Provide consistent service quality'
  ];

  const useCases = [
    {
      title: 'E-commerce Support',
      description: 'Handle order inquiries, returns, product questions, and shipping updates automatically.',
      example: 'Customer asks about order status → AI checks database → Provides real-time update'
    },
    {
      title: 'Technical Support',
      description: 'Troubleshoot common technical issues and guide users through step-by-step solutions.',
      example: 'User reports login issue → AI diagnoses problem → Provides personalized fix'
    },
    {
      title: 'Lead Qualification',
      description: 'Engage website visitors, qualify leads, and schedule appointments with sales team.',
      example: 'Visitor asks about pricing → AI qualifies needs → Books demo with sales rep'
    }
  ];

  return (
    <div className="pt-20">
      <SEO
        title="AI Customer Support Automation | 24/7 Chatbot Solutions | bau.digital"
        description="Automate customer support with intelligent AI chatbots and virtual assistants. Provide instant 24/7 responses, reduce costs by 60%, and improve customer satisfaction with AI automation."
        keywords="AI customer support, chatbot automation, virtual assistant, 24/7 customer service, AI chatbot, customer support automation, intelligent chatbot, conversational AI"
        schema={{
          '@context': 'https://schema.org',
          '@graph': [aiCustomerSupportSchema, faqSchema(faqs), breadcrumbSchema(breadcrumbs)]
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
            <Bot className="w-16 h-16 text-blue-600 dark:text-blue-500 mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900 dark:text-white">
              AI Customer Support
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto">
              Automate your customer support with intelligent AI chatbots and virtual assistants 
              that provide instant, accurate responses 24/7.
            </p>
            <button
              onClick={handleScrollToFeatures}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              Get Started Today
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section py-24 bg-gray-50 dark:bg-gray-800/50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white">
            Key Features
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

      {/* Benefits Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white">
              Why Choose AI Support?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-lg text-gray-700 dark:text-gray-300">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-24 bg-gray-50 dark:bg-gray-800/50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white">
            Use Cases
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {useCases.map((useCase, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow-lg"
              >
                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                  {useCase.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {useCase.description}
                </p>
                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <p className="text-sm text-blue-700 dark:text-blue-300 font-medium">
                    Example: {useCase.example}
                  </p>
                </div>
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
            Transform Your Customer Support
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Ready to provide instant, intelligent support that delights your customers?
          </p>
          <Link
            to="/?contact=true"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            Schedule a Demo
          </Link>
        </div>
      </section>
    </div>
  );
}