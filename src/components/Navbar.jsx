import { useApp } from '../contexts/AppContext';
import { HiSun, HiMoon } from 'react-icons/hi';

const Navbar = () => {
  const { theme, language, toggleTheme, toggleLanguage, t } = useApp();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="#hero" className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:from-blue-700 hover:to-purple-700 transition-all">
            {t.nav.name}
          </a>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex gap-6">
              <a href="#about" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {t.nav.about}
              </a>
              <a href="#experience" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {t.nav.experience}
              </a>
              <a href="#projects" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {t.nav.projects}
              </a>
              <a href="#contact" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                {t.nav.contact}
              </a>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 hover:shadow-lg transition-all transform hover:scale-110"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? (
                  <HiMoon className="w-5 h-5 text-gray-700" />
                ) : (
                  <HiSun className="w-5 h-5 text-yellow-400" />
                )}
              </button>

              <button
                onClick={toggleLanguage}
                className="px-3 py-2 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 hover:shadow-lg transition-all transform hover:scale-110"
                aria-label="Toggle language"
              >
                <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{language === 'en' ? 'VI' : 'EN'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
