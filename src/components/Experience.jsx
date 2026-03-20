import { useApp } from '../contexts/AppContext';
import { FaBriefcase, FaMapMarkerAlt } from 'react-icons/fa';

const Experience = () => {
  const { t } = useApp();

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-12 text-center">
          {t.experience.title}
        </h2>

        <div className="space-y-8">
          {t.experience.items.map((exp, index) => (
            <div key={index} className="relative pl-8 border-l-2 border-blue-500 dark:border-blue-400">
              <div className="absolute w-5 h-5 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full -left-[11px] top-0 shadow-lg animate-pulse"></div>
              
              <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 dark:border-gray-700">
                <div className="flex items-start gap-3 mb-3">
                  <FaBriefcase className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {exp.position}
                    </h3>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-1">
                      <FaMapMarkerAlt className="w-4 h-4" />
                      <p>{exp.company}</p>
                    </div>
                    <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-3">
                      {exp.period}
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 dark:text-gray-300 font-semibold mb-4 pl-8">
                  {exp.project}
                </p>
                <ul className="space-y-2 pl-8">
                  {exp.details.map((detail, idx) => (
                    <li key={idx} className="text-gray-700 dark:text-gray-300 pl-4 relative before:content-['▸'] before:absolute before:left-0 before:text-blue-500 before:font-bold">
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
