import { useApp } from '../contexts/AppContext';
import { FaEnvelope, FaPhone, FaGithub, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  const { t } = useApp();

  return (
    <footer id="contact" className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-gray-800 dark:from-gray-950 dark:to-gray-900 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="flex flex-col items-center sm:items-start group">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-500/20 rounded-lg group-hover:bg-blue-500/30 transition-colors">
                <FaEnvelope className="w-5 h-5 text-blue-400" />
              </div>
              <p className="text-sm text-gray-400 font-medium">Email</p>
            </div>
            <a
              href={`mailto:${t.footer.email}`}
              className="text-white hover:text-blue-400 transition-colors text-center sm:text-left break-all"
            >
              {t.footer.email}
            </a>
          </div>

          <div className="flex flex-col items-center sm:items-start group">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-500/20 rounded-lg group-hover:bg-green-500/30 transition-colors">
                <FaPhone className="w-5 h-5 text-green-400" />
              </div>
              <p className="text-sm text-gray-400 font-medium">Phone</p>
            </div>
            <a
              href={`tel:${t.footer.phone}`}
              className="text-white hover:text-green-400 transition-colors"
            >
              {t.footer.phone}
            </a>
          </div>

          <div className="flex flex-col items-center sm:items-start group">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-purple-500/20 rounded-lg group-hover:bg-purple-500/30 transition-colors">
                <FaGithub className="w-5 h-5 text-purple-400" />
              </div>
              <p className="text-sm text-gray-400 font-medium">GitHub</p>
            </div>
            <a
              href={`https://${t.footer.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-purple-400 transition-colors break-all"
            >
              {t.footer.github}
            </a>
          </div>

          <div className="flex flex-col items-center sm:items-start group">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-orange-500/20 rounded-lg group-hover:bg-orange-500/30 transition-colors">
                <FaMapMarkerAlt className="w-5 h-5 text-orange-400" />
              </div>
              <p className="text-sm text-gray-400 font-medium">Location</p>
            </div>
            <p className="text-white text-center sm:text-left">
              {t.footer.location}
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-700 text-center">
          <p className="text-gray-400">
            {new Date().getFullYear()} {t.nav.name}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
