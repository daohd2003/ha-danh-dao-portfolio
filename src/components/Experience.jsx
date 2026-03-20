import { useApp } from '../contexts/AppContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Experience = () => {
  const { t } = useApp();
  const [ref, isVisible] = useScrollReveal();

  return (
    <section 
      ref={ref}
      id="experience" 
      className={`py-24 px-4 sm:px-6 lg:px-8 bg-gray-900 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-16 text-center font-mono">
          {t.experience.title}
        </h2>

        <div className="space-y-12">
          {t.experience.items.map((exp, index) => (
            <div key={index} className="relative pl-10 border-l-2 border-green-400">
              <div className="absolute w-5 h-5 bg-green-400 rounded-full -left-[11px] top-0 shadow-lg"></div>
              
              <div className="bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-400 transform hover:-translate-y-2 border border-gray-700">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white mb-3 font-mono">
                    {exp.position}
                  </h3>
                  <div className="text-gray-400 mb-2">
                    <p className="font-mono">{exp.company}</p>
                  </div>
                  <p className="text-sm text-green-400 font-semibold mb-4 font-mono">
                    {exp.period}
                  </p>
                </div>
                <p className="text-gray-300 font-semibold mb-5">
                  {exp.project}
                </p>
                <ul className="space-y-3">
                  {exp.details.map((detail, idx) => (
                    <li key={idx} className="text-gray-300 pl-5 relative before:content-['▸'] before:absolute before:left-0 before:text-green-400 before:font-bold">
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
