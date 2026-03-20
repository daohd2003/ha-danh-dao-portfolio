import { useApp } from '../contexts/AppContext';
import { 
  FaGraduationCap, 
  FaCertificate, 
  FaCode, 
  FaServer, 
  FaDatabase, 
  FaProjectDiagram, 
  FaCloud, 
  FaTools 
} from 'react-icons/fa';

const About = () => {
  const { t } = useApp();

  const skillIcons = {
    languages: <FaCode className="w-5 h-5 text-blue-500" />,
    frameworks: <FaServer className="w-5 h-5 text-green-500" />,
    database: <FaDatabase className="w-5 h-5 text-purple-500" />,
    architecture: <FaProjectDiagram className="w-5 h-5 text-orange-500" />,
    devops: <FaCloud className="w-5 h-5 text-cyan-500" />,
    tools: <FaTools className="w-5 h-5 text-red-500" />,
  };

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-800 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-12 text-center">
          {t.about.title}
        </h2>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-4">
              <FaGraduationCap className="w-6 h-6 text-blue-500" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                {t.about.education.title}
              </h3>
            </div>
            <p className="text-gray-700 dark:text-gray-300 font-medium mb-1">
              {t.about.education.school}
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-1">
              {t.about.education.degree}
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-1">
              {t.about.education.period}
            </p>
            <p className="text-blue-600 dark:text-blue-400 font-bold mt-2">
              {t.about.education.gpa}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-4">
              <FaCertificate className="w-6 h-6 text-purple-500" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                {t.about.certifications.title}
              </h3>
            </div>
            <ul className="space-y-2">
              {t.about.certifications.items.map((cert, index) => (
                <li key={index} className="text-gray-700 dark:text-gray-300 flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            {t.about.skills.title}
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(t.about.skills).filter(([key]) => key !== 'title').map(([key, skill]) => (
              <div key={key} className="group">
                <div className="flex items-center gap-2 mb-4">
                  {skillIcons[key]}
                  <h4 className="text-base font-bold text-gray-700 dark:text-gray-300">
                    {skill.label}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 text-sm bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 text-gray-700 dark:text-gray-300 rounded-lg border border-gray-200 dark:border-gray-600 hover:shadow-md hover:scale-105 transition-all duration-200 cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
