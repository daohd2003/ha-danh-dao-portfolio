import { useApp } from '../contexts/AppContext';

const Footer = () => {
  const { t } = useApp();

  return (
    <footer id="contact" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-950 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div className="flex flex-col">
              <p className="text-sm text-gray-500 font-mono mb-2">{t.footer.emailLabel}</p>
              <a
                href={`mailto:${t.footer.email}`}
                className="text-green-400 hover:text-green-300 transition-colors font-mono text-sm break-all"
              >
                {t.footer.email}
              </a>
            </div>

            <div className="flex flex-col">
              <p className="text-sm text-gray-500 font-mono mb-2">{t.footer.phoneLabel}</p>
              <a
                href={`tel:${t.footer.phone}`}
                className="text-green-400 hover:text-green-300 transition-colors font-mono text-sm"
              >
                {t.footer.phone}
              </a>
            </div>

            <div className="flex flex-col">
              <p className="text-sm text-gray-500 font-mono mb-2">{t.footer.githubLabel}</p>
              <a
                href={`https://${t.footer.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-400 hover:text-green-300 transition-colors font-mono text-sm break-all"
              >
                {t.footer.github}
              </a>
            </div>

            <div className="flex flex-col">
              <p className="text-sm text-gray-500 font-mono mb-2">{t.footer.locationLabel}</p>
              <p className="text-gray-300 font-mono text-sm">
                {t.footer.location}
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-800">
            <p className="text-gray-500 font-mono text-xs text-center">
              {new Date().getFullYear()} {t.nav.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
