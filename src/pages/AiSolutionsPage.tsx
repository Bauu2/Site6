import { ArrowLeft, Sparkles, TrendingUp, Clock, Users, CheckCircle, ArrowRight, Brain, Zap, BarChart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { aiSolutionsSchema, breadcrumbSchema } from '../utils/seoSchemas';

export function AiSolutionsPage() {
  const breadcrumbs = [
    { name: 'Home', url: 'https://bau.digital' },
    { name: 'AI Solutions', url: 'https://bau.digital/ai-solutions' }
  ];

  const benefits = [
    'Automate repetitive tasks and free up valuable time',
    'Make data-driven decisions with intelligent insights',
    'Reduce operational costs through smart automation',
    'Scale your operations without proportional cost increases',
    'Stay competitive in an AI-driven marketplace'
  ];

  const stats = [
    {
      icon: TrendingUp,
      stat: '67%',
      text: 'of businesses report improved efficiency after AI implementation'
    },
    {
      icon: Clock,
      stat: '40%',
      text: 'average reduction in time spent on routine tasks'
    },
    {
      icon: Users,
      stat: '2.3x',
      text: 'faster decision-making with AI-powered insights'
    }
  ];

  const solutions = [
    {
      icon: Brain,
      title: 'Process Automation',
      description: 'Identify and automate repetitive workflows to save time and reduce errors.'
    },
    {
      icon: BarChart,
      title: 'Data Analysis',
      description: 'Transform your data into actionable insights and predictive analytics.'
    },
    {
      icon: Zap,
      title: 'Custom AI Tools',
      description: 'Build tailored AI solutions that address your specific business challenges.'
    }
  ];

  return (
    <div className="pt-20">
      <SEO
        title="Custom AI Solutions for Business Growth | AI Automation & Analytics | bau.digital"
        description="Discover how custom AI solutions can streamline your business operations, automate processes, and provide data-driven insights. Professional AI consulting and implementation."
        keywords="AI business solutions, process automation, AI consulting, business intelligence, custom AI development, data analytics, AI implementation"
        schema={{
          '@context': 'https://schema.org',
          '@graph': [aiSolutionsSchema, breadcrumbSchema(breadcrumbs)]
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
            <Sparkles className="w-16 h-16 text-blue-600 dark:text-blue-500 mx-auto mb-6" />
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900 dark:text-white leading-tight">
              AI Solutions for
              <br />
              <span className="text-blue-600 dark:text-blue-500">
                Modern Business
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto">
              Harness the power of artificial intelligence to streamline operations, 
              gain valuable insights, and stay ahead in today's competitive landscape.
            </p>

            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6 mb-12 max-w-2xl mx-auto">
              <p className="text-lg text-blue-800 dark:text-blue-200">
                AI isn't just for tech giants. Small and medium businesses are using AI to 
                compete more effectively and operate more efficiently than ever before.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800/50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            The Impact of AI on Business
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center bg-white dark:bg-gray-900 p-8 rounded-xl shadow-lg">
                <stat.icon className="w-12 h-12 text-blue-600 dark:text-blue-500 mx-auto mb-4" />
                <div className="text-4xl font-bold text-blue-600 dark:text-blue-500 mb-2">
                  {stat.stat}
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  {stat.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900 dark:text-white">
              How AI Can Transform Your Business
            </h2>
            
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-12">
              Every business has unique challenges. AI solutions should be tailored to address 
              your specific needs and goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {solutions.map((solution, index) => (
              <div key={index} className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
                <solution.icon className="w-12 h-12 text-blue-600 dark:text-blue-500 mb-4" />
                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                  {solution.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {solution.description}
                </p>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
              What You Can Expect
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3 text-left">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <span className="text-lg text-gray-700 dark:text-gray-300">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800/50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900 dark:text-white">
              Getting Started is Simple
            </h2>
            
            <div className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow-lg mb-8">
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                Not sure where AI fits in your business? Let's have a conversation about your 
                current processes and explore opportunities together.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div className="flex items-start gap-3">
                  <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Discovery Call</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">We discuss your business challenges and identify AI opportunities</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Custom Strategy</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">Receive a tailored plan for implementing AI in your business</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Implementation</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">We build and deploy your AI solution with ongoing support</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-700 dark:to-blue-900">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Explore AI for Your Business?
            </h2>
            
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Let's discuss how AI can address your specific challenges and help you 
              work more efficiently. No obligation, just insights.
            </p>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-8 max-w-lg mx-auto">
              <p className="text-blue-100 text-sm mb-2">
                <strong className="text-white">What to expect:</strong>
              </p>
              <p className="text-blue-200 text-sm">
                A 30-minute conversation about your business needs and how AI might help. 
                No sales pressure, just practical insights you can use.
              </p>
            </div>
            
            <a
              href="mailto:hello@bau.digital?subject=AI Solutions Consultation&body=Hi! I'm interested in learning how AI can help my business. I'd like to schedule a consultation to discuss: [DESCRIBE YOUR BUSINESS/CHALLENGES HERE]"
              className="inline-flex items-center gap-3 bg-white text-blue-600 px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              Start the Conversation
              <ArrowRight className="w-5 h-5" />
            </a>
            
            <p className="text-blue-200 text-sm mt-4">
              Typically respond within 24 hours
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}