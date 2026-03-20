import { useState } from 'react';
import { useApp } from '../contexts/AppContext';

const Navbar = () => {
  const { language, toggleLanguage, t } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#about', label: t.nav.about },
    { href: '#experience', label: t.nav.experience },
    { href: '#projects', label: t.nav.projects },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-md border-b border-gray-700 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="#hero" className="text-lg font-bold font-mono text-green-400 hover:text-green-300 transition-colors">
            {t.nav.name}
          </a>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex gap-6">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="text-sm font-mono text-gray-300 hover:text-green-400 transition-colors">
                  {item.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                className="sm:hidden w-10 h-10 rounded bg-gray-800 border border-gray-700 hover:border-green-400 transition-all text-gray-300 flex items-center justify-center"
                aria-label="Toggle navigation menu"
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-navigation-menu"
              >
                <span className="font-mono text-lg leading-none">☰</span>
              </button>
              <button
                onClick={toggleLanguage}
                className="px-3 py-1 rounded bg-gray-800 border border-gray-700 hover:border-green-400 transition-all font-mono text-sm"
                aria-label="Toggle language"
              >
                <span className="text-gray-300">{language === 'en' ? 'VI' : 'EN'}</span>
              </button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div id="mobile-navigation-menu" className="sm:hidden pb-4">
            <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="block px-3 py-2 rounded text-sm font-mono text-gray-300 hover:text-green-400 hover:bg-gray-900 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
