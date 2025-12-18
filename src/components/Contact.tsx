import { Mail } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="relative py-24 bg-gray-50 dark:bg-gray-800/50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Mail className="w-16 h-16 text-blue-600 dark:text-blue-500 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
            Ready to Get Started?
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto">
            Let's discuss your project and create something amazing together. 
            Drop us a line and we'll get back to you within 24 hours.
          </p>
          <a
            href="mailto:hello@bau.digital"
            className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            <Mail className="w-6 h-6" />
            hello@bau.digital
          </a>
          <p className="text-gray-500 dark:text-gray-400 mt-6">
            We typically respond within 24 hours
          </p>
        </div>
      </div>
    </section>
  );
}