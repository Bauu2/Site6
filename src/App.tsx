import { Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatedBackground } from './components/AnimatedBackground';
import { LoadingScreen } from './components/LoadingScreen';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WebDevelopmentPage } from './pages/WebDevelopmentPage';
import { AiCustomerSupportPage } from './pages/AiCustomerSupportPage';
import { AiSolutionsPage } from './pages/AiSolutionsPage';
import { CookieConsent } from './components/CookieConsent';
import { SEO } from './components/SEO';
import { homePageSchema, organizationSchema } from './utils/seoSchemas';

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    const params = new URLSearchParams(location.search);
    if (params.get('contact') === 'true' && location.pathname === '/') {
      setTimeout(() => {
        const contactElement = document.getElementById('contact');
        if (contactElement) {
          const headerHeight = 80;
          const targetPosition = contactElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
          window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location.pathname, location.search]);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Create navigation function that shows loading screen
  const navigateWithLoading = (path: string) => {
    if (location.pathname !== path) {
      setIsNavigating(true);
      setTimeout(() => {
        navigate(path);
        window.scrollTo(0, 0);
        setTimeout(() => {
          setIsNavigating(false);
        }, 1500);
      }, 100);
    }
  };

  if (isLoading || isNavigating) {
    return <LoadingScreen />;
  }

  return (
    <div className="relative min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <AnimatedBackground />
      <div className="relative z-10">
        <Header navigateWithLoading={navigateWithLoading} />
        <Routes>
          <Route path="/" element={
            <>
              <SEO
                title="bau.digital | Web Development & AI Automation Solutions"
                description="Professional web development, AI customer support automation, and custom AI solutions. Transform your business with cutting-edge technology and 24/7 intelligent automation."
                keywords="web development, AI automation, AI customer support, custom AI solutions, chatbot development, machine learning, business automation, responsive web design"
                schema={{
                  '@context': 'https://schema.org',
                  '@graph': [homePageSchema, organizationSchema]
                }}
              />
              <Hero />
              <Services navigateWithLoading={navigateWithLoading} />
              <About />
              <Contact />
            </>
          } />
          <Route path="/web-development" element={<WebDevelopmentPage />} />
          <Route path="/ai-customer-support" element={<AiCustomerSupportPage />} />
          <Route path="/ai-solutions" element={<AiSolutionsPage />} />
        </Routes>
        <Footer />
      </div>
      <CookieConsent />
    </div>
  );
}

export default App;
