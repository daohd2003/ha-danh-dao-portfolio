import { useApp } from '../contexts/AppContext';

const Navbar = () => {
  const { language, toggleLanguage, t } = useApp();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-md border-b border-gray-700 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <a href="#hero" className="text-lg font-bold font-mono text-green-400 hover:text-green-300 transition-colors">
            {t.nav.name}
          </a>

          <div className="flex items-center gap-6">
            <div className="hidden sm:flex gap-6">
              <a href="#about" className="text-sm font-mono text-gray-300 hover:text-green-400 transition-colors">
                {t.nav.about}
              </a>
              <a href="#experience" className="text-sm font-mono text-gray-300 hover:text-green-400 transition-colors">
                {t.nav.experience}
              </a>
              <a href="#projects" className="text-sm font-mono text-gray-300 hover:text-green-400 transition-colors">
                {t.nav.projects}
              </a>
              <a href="#contact" className="text-sm font-mono text-gray-300 hover:text-green-400 transition-colors">
                {t.nav.contact}
              </a>
            </div>

            <div className="flex items-center gap-2">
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
      </div>
    </nav>
  );
};

export default Navbar;
