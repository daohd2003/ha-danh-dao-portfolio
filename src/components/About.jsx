import { useApp } from '../contexts/AppContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

const About = () => {
  const { t } = useApp();
  const [ref, isVisible] = useScrollReveal();

  return (
    <section 
      ref={ref}
      id="about" 
      className={`py-24 px-4 sm:px-6 lg:px-8 bg-gray-800 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-16 text-center font-mono">
          {t.about.title}
        </h2>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-gray-900 p-8 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-400 transform hover:-translate-y-2 border border-gray-700">
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-green-400 font-mono mb-1">
                {t.about.education.title}
              </h3>
              <div className="h-1 w-16 bg-green-400"></div>
            </div>
            <p className="text-gray-300 font-medium mb-2">
              {t.about.education.school}
            </p>
            <p className="text-gray-400 mb-2">
              {t.about.education.degree}
            </p>
            <p className="text-gray-400 mb-3">
              {t.about.education.period}
            </p>
            <p className="text-green-400 font-bold text-lg font-mono">
              {t.about.education.gpa}
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-400 transform hover:-translate-y-2 border border-gray-700">
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-purple-400 font-mono mb-1">
                {t.about.certifications.title}
              </h3>
              <div className="h-1 w-16 bg-purple-400"></div>
            </div>
            <ul className="space-y-3">
              {t.about.certifications.items.map((cert, index) => (
                <li key={index} className="text-gray-300 flex items-start gap-3">
                  <span className="text-green-400 mt-1 font-mono">✓</span>
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-gray-900 p-8 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-400 border border-gray-700">
          <h3 className="text-2xl font-bold text-white mb-10 text-center font-mono">
            {t.about.skills.title}
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(t.about.skills).filter(([key]) => key !== 'title').map(([key, skill]) => (
              <div key={key} className="group">
                <div className="mb-4">
                  <h4 className="text-base font-bold text-green-400 font-mono mb-1">
                    {skill.label}
                  </h4>
                  <div className="h-0.5 w-12 bg-green-400"></div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, index) => (
                    <span
                      key={index}
                      className="px-3 py-2 text-sm font-mono bg-gray-800 text-gray-300 rounded border border-gray-700 hover:border-green-400 hover:text-green-400 transition-all duration-300 cursor-default"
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
