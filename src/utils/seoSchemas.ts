export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'bau.digital',
  url: 'https://bau.digital',
  logo: 'https://bau.digital/logo.png',
  description: 'Professional web development and AI automation solutions for businesses',
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'hello@bau.digital',
    contactType: 'Customer Service',
    availableLanguage: ['English']
  },
  sameAs: [
    'https://www.linkedin.com/company/bau-digital',
    'https://twitter.com/baudigital'
  ]
};

export const homePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'bau.digital',
  url: 'https://bau.digital',
  description: 'Professional web development, AI customer support, and custom AI solutions to help businesses grow and automate operations',
  publisher: {
    '@type': 'Organization',
    name: 'bau.digital',
    logo: {
      '@type': 'ImageObject',
      url: 'https://bau.digital/logo.png'
    }
  },
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://bau.digital/search?q={search_term_string}',
    'query-input': 'required name=search_term_string'
  }
};

export const webDevelopmentSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Web Development',
  provider: {
    '@type': 'Organization',
    name: 'bau.digital',
    url: 'https://bau.digital'
  },
  description: 'Custom web development services including responsive websites, e-commerce platforms, and SaaS applications built with modern technologies',
  areaServed: 'Worldwide',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Web Development Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Custom Web Applications',
          description: 'Tailored web applications built with React, Node.js, and modern frameworks'
        }
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'E-commerce Solutions',
          description: 'Full-featured online stores with payment integration and inventory management'
        }
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Responsive Website Design',
          description: 'Mobile-first websites optimized for all devices and screen sizes'
        }
      }
    ]
  }
};

export const aiCustomerSupportSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'AI Customer Support',
  provider: {
    '@type': 'Organization',
    name: 'bau.digital',
    url: 'https://bau.digital'
  },
  description: '24/7 AI-powered customer support automation with intelligent chatbots and virtual assistants',
  areaServed: 'Worldwide',
  offers: {
    '@type': 'Offer',
    description: 'Automated customer support with AI chatbots providing instant responses and 24/7 availability'
  }
};

export const aiSolutionsSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'AI Solutions',
  provider: {
    '@type': 'Organization',
    name: 'bau.digital',
    url: 'https://bau.digital'
  },
  description: 'Custom AI solutions including machine learning models, predictive analytics, and process automation',
  areaServed: 'Worldwide'
};

export const faqSchema = (faqs: Array<{ question: string; answer: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(faq => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer
    }
  }))
});

export const breadcrumbSchema = (items: Array<{ name: string; url: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url
  }))
});
