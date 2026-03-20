import { useApp } from '../contexts/AppContext';
import ProjectCard from './ProjectCard';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Projects = () => {
  const { t } = useApp();
  const [ref, isVisible] = useScrollReveal();

  return (
    <section 
      ref={ref}
      id="projects" 
      className={`py-24 px-4 sm:px-6 lg:px-8 bg-gray-800 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-16 text-center font-mono">
          {t.projects.title}
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.projects.items.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
