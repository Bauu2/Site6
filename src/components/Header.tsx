import { Code2, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  navigateWithLoading: (path: string) => void;
}

export function Header({ navigateWithLoading }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleNavigateHome = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    if (e && 'preventDefault' in e) {
      e.preventDefault();
    }
    if (!isHomePage) {
      navigateWithLoading('/');
    }
  };

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const headerHeight = 80; // Account for fixed header
      const targetPosition = targetElement.offsetTop - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
    closeMobileMenu();
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="flex items-center gap-2 hover:opacity-75 transition-opacity cursor-pointer"
              onClick={(e) => handleNavigateHome(e)}
            >
              <Code2 className="w-8 h-8 text-blue-600 dark:text-blue-500" />
              <span className="text-2xl font-bold">
                <span className="text-gray-900 dark:text-white">bau</span>
                <span className="text-blue-600 dark:text-blue-500">.digital</span>
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {isHomePage ? (
                <>
                  <a
                    href="#services"
                    onClick={(e) => handleSmoothScroll(e, 'services')}
                    className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-500 transition-colors"
                  >
                    Services
                  </a>
                  <a
                    href="#about"
                    onClick={(e) => handleSmoothScroll(e, 'about')}
                    className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-500 transition-colors"
                  >
                    About
                  </a>
                  <a
                    href="#contact"
                    onClick={(e) => handleSmoothScroll(e, 'contact')}
                    className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-500 transition-colors"
                  >
                    Contact
                  </a>
                </>
              ) : (
                <button
                  onClick={(e) => handleNavigateHome(e)}
                  className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-500 transition-colors"
                >
                  Back to Home
                </button>
              )}
              <ThemeToggle />
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-4">
              <ThemeToggle />
              <button
                onClick={toggleMobileMenu}
                className="p-2 rounded-lg transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                ) : (
                  <Menu className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={closeMobileMenu}
        />
        
        {/* Sidebar */}
        <div
          className={`absolute right-0 top-0 h-full w-80 bg-white dark:bg-gray-900 shadow-2xl transform transition-transform duration-300 ease-in-out ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-800">
              <Link
                to="/"
                className="flex items-center gap-2 hover:opacity-75 transition-opacity cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  closeMobileMenu();
                  handleNavigateHome(e);
                }}
              >
                <Code2 className="w-6 h-6 text-blue-600 dark:text-blue-500" />
                <span className="text-xl font-bold">
                  <span className="text-gray-900 dark:text-white">bau</span>
                  <span className="text-blue-600 dark:text-blue-500">.digital</span>
                </span>
              </Link>
              <button
                onClick={closeMobileMenu}
                className="p-2 rounded-lg transition-all duration-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Close menu"
              >
                <X className="w-6 h-6 text-gray-700 dark:text-gray-300" />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 px-6 py-8">
              <div className="space-y-6">
                {isHomePage ? (
                  <>
                    <a
                      href="#services"
                      onClick={(e) => handleSmoothScroll(e, 'services')}
                      className="block text-xl font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-500 transition-colors py-3 border-b border-gray-100 dark:border-gray-800"
                    >
                      Services
                    </a>
                    <a
                      href="#about"
                      onClick={(e) => handleSmoothScroll(e, 'about')}
                      className="block text-xl font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-500 transition-colors py-3 border-b border-gray-100 dark:border-gray-800"
                    >
                      About
                    </a>
                    <a
                      href="#contact"
                      onClick={(e) => handleSmoothScroll(e, 'contact')}
                      className="block text-xl font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-500 transition-colors py-3 border-b border-gray-100 dark:border-gray-800"
                    >
                      Contact
                    </a>
                  </>
                ) : (
                  <button
                    onClick={(e) => {
                      closeMobileMenu();
                      handleNavigateHome(e);
                    }}
                    className="block text-xl font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-500 transition-colors py-3 border-b border-gray-100 dark:border-gray-800"
                  >
                    Back to Home
                  </button>
                )}
              </div>
            </nav>

            {/* Footer */}
            <div className="p-6 border-t border-gray-200 dark:border-gray-800">
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                &copy; 2024 bau.digital
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}